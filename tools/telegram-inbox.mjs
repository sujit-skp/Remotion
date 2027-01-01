#!/usr/bin/env node
// Telegram task inbox: text tasks to Claude from a phone, get short status lines back.
//
//   node tools/telegram-inbox.mjs pair            lock the bot to ONE Telegram account (run once)
//   node tools/telegram-inbox.mjs listen          answer the phone; put tasks in the inbox (keep running)
//   node tools/telegram-inbox.mjs wait            exit as soon as a task is waiting (wakes Claude up)
//   node tools/telegram-inbox.mjs take            print the oldest task and mark it taken
//   node tools/telegram-inbox.mjs status "text"   set what the phone sees as "Now"
//   node tools/telegram-inbox.mjs send "text"     send one short line to the phone
//   node tools/telegram-inbox.mjs limits          print the 5-hour and weekly limits here
//
// Key: TELEGRAM_BOT_TOKEN in Remotion/.env (never printed). State: ~/.claude/telegram-inbox (not in git).
// Only outgoing requests to api.telegram.org; only the paired private chat is obeyed.
// This script never runs anything that a message says: it only stores the text for Claude to read.
import {spawn} from 'node:child_process';
import {randomInt} from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = process.env.TELEGRAM_INBOX_DIR || path.join(os.homedir(), '.claude', 'telegram-inbox');
const INBOX = path.join(DIR, 'inbox');
const TAKEN = path.join(DIR, 'taken');
const F = (name) => path.join(DIR, name);
for (const d of [INBOX, TAKEN]) fs.mkdirSync(d, {recursive: true});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const die = (msg) => {
  console.error(msg);
  process.exit(1);
};
const readJson = (file, fallback) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
};
const writeJson = (file, data) => {
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, file);
};

// ---------- Telegram ----------
const readToken = () => {
  if (process.env.TELEGRAM_BOT_TOKEN) return process.env.TELEGRAM_BOT_TOKEN.trim();
  let env = '';
  try {
    env = fs.readFileSync(path.join(ROOT, '.env'), 'utf8');
  } catch {}
  const m = env.match(/^\s*TELEGRAM_BOT_TOKEN\s*=\s*["']?([^"'\r\n]+)/m);
  return m ? m[1].trim() : '';
};
// A different server is allowed only on this laptop (used by the test).
const testBase = process.env.TELEGRAM_TEST_BASE || '';
if (testBase && !/^http:\/\/127\.0\.0\.1:\d+$/.test(testBase)) die('TELEGRAM_TEST_BASE must be http://127.0.0.1:<port>');
const BASE = testBase || 'https://api.telegram.org';
let token = '';
const needToken = () => {
  token = readToken();
  if (!/^\d+:[\w-]{20,}$/.test(token)) die('TELEGRAM_BOT_TOKEN is missing or malformed in Remotion/.env (it must be on its own line).');
};
const clean = (s) => (token ? String(s).split(token).join('<token>') : String(s));

const api = async (method, body, timeoutMs = 20000) => {
  let res;
  try {
    res = await fetch(`${BASE}/bot${token}/${method}`, {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (e) {
    throw new Error(clean(`network: ${e.cause?.code || e.name}`));
  }
  const j = await res.json().catch(() => ({}));
  if (!j.ok) {
    const err = new Error(clean(`${method}: ${res.status} ${j.description || ''}`));
    err.code = res.status;
    err.retryAfter = j.parameters?.retry_after;
    throw err;
  }
  return j.result;
};
const say = (chatId, text) => api('sendMessage', {chat_id: chatId, text: String(text).slice(0, 1000), link_preview_options: {is_disabled: true}});
const owner = () => readJson(F('owner.json'), null);
const needOwner = () => owner()?.chatId ?? die('Not paired yet. Run: node tools/telegram-inbox.mjs pair');
const isOwnerMsg = (m, o) => m?.chat?.type === 'private' && m.chat.id === o.chatId && m.from?.id === o.userId;

// ---------- limits ----------
const findClaude = () => {
  const ext = path.join(os.homedir(), '.vscode', 'extensions');
  let dirs = [];
  try {
    dirs = fs.readdirSync(ext).filter((d) => d.startsWith('anthropic.claude-code-'));
  } catch {}
  const ver = (d) => (d.match(/(\d+)\.(\d+)\.(\d+)/) || [0, 0, 0, 0]).slice(1).map(Number);
  dirs.sort((a, b) => {
    const [x, y] = [ver(a), ver(b)];
    return y[0] - x[0] || y[1] - x[1] || y[2] - x[2];
  });
  return dirs.map((d) => path.join(ext, d, 'resources', 'native-binary', 'claude.exe')).find((p) => fs.existsSync(p));
};
const getLimits = () =>
  new Promise((resolve) => {
    const exe = findClaude();
    if (!exe) return resolve('Limits: Claude Code program not found on the laptop.');
    // No shell here, so "/usage" is not rewritten into a Windows path (Git Bash does that).
    const p = spawn(exe, ['-p', '/usage', '--output-format', 'json'], {cwd: DIR, windowsHide: true, stdio: ['ignore', 'pipe', 'ignore']});
    let out = '';
    const timer = setTimeout(() => p.kill(), 60000);
    p.stdout.on('data', (d) => (out += d));
    p.on('error', () => {
      clearTimeout(timer);
      resolve('Limits: could not start Claude Code.');
    });
    p.on('close', () => {
      clearTimeout(timer);
      let j = {};
      try {
        j = JSON.parse(out);
      } catch {}
      const lines = String(j.result || '').split('\n').filter((l) => /^Current (session|week)/.test(l));
      resolve(lines.length ? lines.join('\n') : 'Limits: could not be read right now. Check /usage in VS Code.');
    });
  });

// ---------- inbox ----------
const waiting = () => fs.readdirSync(INBOX).filter((f) => f.endsWith('.json')).sort();
const paused = () => fs.existsSync(F('paused'));
const HELP = [
  'Send a task in plain words and it goes in the queue.',
  '',
  'limits: 5-hour and weekly limits',
  'status: what is running and waiting',
  'stop: start nothing new',
  'go: carry on after stop',
  'clear: empty the queue',
].join('\n');

const statusText = () => {
  const s = readJson(F('status.json'), null);
  const mins = s ? Math.round((Date.now() - s.at) / 60000) : 0;
  const q = waiting();
  const out = [`Now: ${s ? `${s.text} (set ${mins} min ago)` : 'nothing reported yet'}`, `Waiting: ${q.length}`];
  q.slice(0, 5).forEach((f, i) => out.push(`${i + 1}. ${String(readJson(path.join(INBOX, f), {}).text || '').slice(0, 80)}`));
  if (paused()) out.push('STOPPED: send "go" to carry on.');
  return out.join('\n');
};

const handle = async (m, updateId) => {
  const text = (m.text || '').trim();
  if (!text) return 'Text messages only, please.';
  const cmd = text.toLowerCase().replace(/^\//, '').replace(/[.!?]+$/, '');
  if (cmd === 'help' || cmd === 'start') return HELP;
  if (cmd === 'limits' || cmd === 'limit' || cmd === 'usage') return getLimits();
  if (cmd === 'status') return statusText();
  if (cmd === 'stop') {
    fs.writeFileSync(F('paused'), new Date().toISOString());
    return 'OK. The current step may finish, then nothing new starts. Send "go" to carry on.';
  }
  if (cmd === 'go') {
    fs.rmSync(F('paused'), {force: true});
    return `OK, carrying on. Waiting: ${waiting().length}`;
  }
  if (cmd === 'clear') {
    const q = waiting();
    q.forEach((f) => fs.rmSync(path.join(INBOX, f), {force: true}));
    return `Queue emptied (${q.length} removed).`;
  }
  const task = text.replace(/^\/?task[:\s]+/i, '').trim();
  writeJson(path.join(INBOX, `${String(updateId).padStart(14, '0')}.json`), {text: task, sentAt: new Date(m.date * 1000).toISOString()});
  return `Added. Waiting: ${waiting().length}${paused() ? ' (stopped: send "go")' : ''}`;
};

// ---------- commands ----------
const getUpdates = (offset) => api('getUpdates', {offset, timeout: 25, allowed_updates: ['message']}, 40000);

const pair = async () => {
  needToken();
  const me = await api('getMe', {});
  const code = String(randomInt(100000, 1000000));
  console.log(`Bot: @${me.username}\nOn your phone, open that bot, press Start, then send this code: ${code}\nWaiting 10 minutes...`);
  const end = Date.now() + 10 * 60000;
  let offset = 0;
  let wrong = 0;
  while (Date.now() < end) {
    for (const u of await getUpdates(offset)) {
      offset = u.update_id + 1;
      const m = u.message;
      if (m?.chat?.type !== 'private' || !/^\d{6}$/.test((m.text || '').trim())) continue;
      if (m.text.trim() !== code) {
        if (++wrong >= 5) die('Five wrong codes: pairing stopped. Run pair again.');
        continue;
      }
      writeJson(F('owner.json'), {chatId: m.chat.id, userId: m.from.id, pairedAt: new Date().toISOString()});
      writeJson(F('offset.json'), {offset});
      await say(m.chat.id, `Paired. Only this account is obeyed.\n\n${HELP}`);
      console.log('Paired.');
      return;
    }
  }
  die('No code received in 10 minutes.');
};

const listen = async () => {
  needToken();
  needOwner();
  const o = owner();
  const other = readJson(F('listener.json'), null);
  if (other?.pid && other.pid !== process.pid) {
    let alive = false;
    try {
      process.kill(other.pid, 0); // signal 0 only asks "is it running?"
      alive = true;
    } catch {}
    if (alive && Date.now() - other.beat < 120000) die(`Already listening (process ${other.pid}).`);
  }
  let {offset} = readJson(F('offset.json'), {offset: 0});
  let fails = 0;
  console.log('Listening.');
  for (;;) {
    writeJson(F('listener.json'), {pid: process.pid, beat: Date.now()});
    try {
      const updates = await getUpdates(offset);
      fails = 0;
      for (const u of updates) {
        if (isOwnerMsg(u.message, o)) {
          const reply = await handle(u.message, u.update_id);
          await say(o.chatId, reply).catch((e) => console.error(e.message));
        } else console.error('Ignored a message from an unknown sender.');
        offset = u.update_id + 1;
        writeJson(F('offset.json'), {offset});
      }
    } catch (e) {
      if (e.code === 401 || e.code === 404) die('Telegram refused the token. Check TELEGRAM_BOT_TOKEN.');
      if (fails++ === 0) console.error(e.message);
      await sleep(Math.max((e.retryAfter || 0) * 1000, Math.min(60000, 2000 * 2 ** Math.min(fails, 5))));
    }
  }
};

const wait = async () => {
  while (paused() || !waiting().length) await sleep(3000);
  console.log(`Tasks waiting: ${waiting().length}. Read the next one with: node tools/telegram-inbox.mjs take`);
};

const take = () => {
  if (paused()) return console.log('STOPPED by the user: start nothing new.');
  const [f] = waiting();
  if (!f) return console.log('No tasks waiting.');
  const t = readJson(path.join(INBOX, f), {});
  fs.renameSync(path.join(INBOX, f), path.join(TAKEN, f));
  console.log(JSON.stringify({...t, stillWaiting: waiting().length}, null, 2));
};

const [cmd, ...rest] = process.argv.slice(2);
const text = rest.join(' ').trim();
try {
  if (cmd === 'pair') await pair();
  else if (cmd === 'listen') await listen();
  else if (cmd === 'wait') await wait();
  else if (cmd === 'take') take();
  else if (cmd === 'limits') console.log(await getLimits());
  else if (cmd === 'status' && text) writeJson(F('status.json'), {text: text.slice(0, 200), at: Date.now()});
  else if (cmd === 'send' && text) {
    needToken();
    await say(needOwner(), text);
    console.log('Sent.');
  } else die('Use: pair | listen | wait | take | limits | status "text" | send "text"');
} catch (e) {
  die(clean(e.message));
}
