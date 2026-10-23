// DevKathaHQ Flow helper server (http://127.0.0.1:7890), started by tools/start-flow-chrome.cmd or
//   node DevKathaHQ/tools/log_server.js
//
// 1. POST /log   {time, level, msg}  -> appends to logs/extension_live.log
//    POST /log   {reset: true}        -> a new run: the old log becomes extension_live.prev.log, a fresh one starts
//                                        (so the log never grows past two runs)
// 2. POST /file  {path}               -> a finished Flow download from the extension. Chrome can only save inside
//    Downloads/, so the extension saves to Downloads/DevKathaHQ/<story>/ and this moves the file into the story:
//      scene007__….jpg        -> Stories/<story>/media/images/inbox/   (tools/prep_images.py numbers it as scene 7)
//      scene007-video__….mp4  -> Stories/<story>/media/videos/scenes/scene7.mp4 (an older take -> scenes/replaced/)
//      char03__….jpg          -> Stories/<story>/media/images/characters/
//    A story loaded with tools/flow-load.mjs can live anywhere: extension/flow_target.json ({story, dir, images}) says
//    where its folder is, and its scene images go to <dir>/<images>/ (default media/images/inbox/).
//    Files for a story folder that doesn't exist stay in Downloads (flow_helper.py --import-inbox moves them later).
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LOG_DIR = path.join(ROOT, 'logs');
const LOG_FILE = path.join(LOG_DIR, 'extension_live.log');
const PREV_LOG = path.join(LOG_DIR, 'extension_live.prev.log');
const DL_ROOT = path.join(os.homedir(), 'Downloads', 'DevKathaHQ');
const TARGET_FILE = path.join(ROOT, 'extension', 'flow_target.json');

// The story folder for a download: Stories/<story> here, or the folder tools/flow-load.mjs recorded for that story
function storyFolder(story) {
  const own = path.join(ROOT, 'Stories', story);
  if (fs.existsSync(own)) return { dir: own, images: path.join('media', 'images', 'inbox') };
  try {
    const t = JSON.parse(fs.readFileSync(TARGET_FILE, 'utf8'));
    if (t.story === story && t.dir && fs.existsSync(t.dir)) return { dir: t.dir, images: t.images || path.join('media', 'images', 'inbox') };
  } catch (e) {}
  return null;
}

fs.mkdirSync(LOG_DIR, { recursive: true });

function startLog(why) {
  try { if (fs.existsSync(LOG_FILE)) fs.renameSync(LOG_FILE, PREV_LOG); } catch (e) {}
  fs.writeFileSync(LOG_FILE, `=== DevKathaHQ Auto-Pilot Live Log (${why}) ${new Date().toISOString()} ===\n`, 'utf8');
}

function logLine(level, msg) {
  fs.appendFileSync(LOG_FILE, `[${new Date().toLocaleTimeString()}] [${level}] ${msg}\n`, 'utf8');
}

function moveFile(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  try {
    fs.renameSync(src, dst);
  } catch (e) {
    if (e.code !== 'EXDEV') throw e;
    fs.copyFileSync(src, dst);
    fs.unlinkSync(src);
  }
}

function stamp() {
  return new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
}

// Returns a short description of what happened, or throws
function routeDownload(file) {
  const rel = path.relative(DL_ROOT, path.resolve(file));
  const parts = rel.split(path.sep);
  if (rel.startsWith('..') || path.isAbsolute(rel) || parts.length !== 2) return `left in Downloads (not a DevKathaHQ story download)`;
  const [story, name] = parts;
  const target = storyFolder(story);
  if (!target) return `left in Downloads (no folder for story "${story}")`;
  const storyDir = target.dir;

  let m;
  if ((m = name.match(/^scene(\d+)-video__/i))) {
    const n = parseInt(m[1], 10);
    const dir = path.join(storyDir, 'media', 'videos', 'scenes');
    const dst = path.join(dir, `scene${n}${path.extname(name).toLowerCase()}`);
    if (fs.existsSync(dst)) moveFile(dst, path.join(dir, 'replaced', `scene${n}__${stamp()}${path.extname(dst)}`));
    moveFile(file, dst);
    return `-> ${dst}`;
  }
  let dst = null;
  if (/^scene\d+__/i.test(name)) dst = path.join(storyDir, target.images, name);
  else if (/^char\d+__/i.test(name)) dst = path.join(storyDir, 'media', 'images', 'characters', name);
  if (!dst) return `left in Downloads (no scene/char prefix)`;
  moveFile(file, dst);
  return `-> ${dst}`;
}

// Chrome may still hold the file for a moment after "complete"
async function routeWithRetry(file) {
  for (let i = 0; ; i++) {
    try {
      return routeDownload(file);
    } catch (e) {
      if (i >= 9 || !['EBUSY', 'EPERM', 'EACCES'].includes(e.code)) throw e;
      await new Promise(r => setTimeout(r, 500));
    }
  }
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => { try { resolve(JSON.parse(body)); } catch (e) { reject(e); } });
  });
}

startLog('server start');

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  const reply = (code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
  try {
    if (req.method === 'POST' && req.url === '/log') {
      const data = await readJson(req);
      if (data.reset) {
        startLog(`new run${data.story ? `: ${data.story}` : ''}`);
      } else {
        fs.appendFileSync(LOG_FILE, `[${data.time || new Date().toLocaleTimeString()}] [${(data.level || 'info').toUpperCase()}] ${data.msg}\n`, 'utf8');
      }
      return reply(200, { ok: true });
    }
    if (req.method === 'POST' && req.url === '/file') {
      const data = await readJson(req);
      const what = await routeWithRetry(data.path);
      logLine('SUCCESS', `📂 ${path.basename(data.path)} ${what}`);
      return reply(200, { ok: true, what });
    }
    reply(404, { ok: false });
  } catch (e) {
    try { logLine('ERROR', `📂 server: ${e.message}`); } catch (e2) {}
    reply(400, { ok: false, error: e.message });
  }
});

server.listen(7890, '127.0.0.1', () => {
  console.log(`[DevKathaHQ server] http://127.0.0.1:7890 -> ${LOG_FILE}; moves ${DL_ROOT}\\<story>\\ files into the story's folder`);
});
