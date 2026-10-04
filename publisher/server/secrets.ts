// Encryption for sign-in tokens. A random 256-bit master key is created once and stored protected by
// Windows (DPAPI, current user), so the data folder is useless to other users or on another computer.
// Tokens are encrypted with AES-256-GCM under that key.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { DATA_DIR } from './paths.ts';

const KEY_FILE = path.join(DATA_DIR, 'master.key');

const dpapi = (mode: 'Protect' | 'Unprotect', b64: string): string =>
  execFileSync(
    'powershell.exe',
    [
      '-NoProfile',
      '-NonInteractive',
      '-Command',
      `Add-Type -AssemblyName System.Security; $in = [Console]::In.ReadToEnd().Trim(); [Convert]::ToBase64String([Security.Cryptography.ProtectedData]::${mode}([Convert]::FromBase64String($in), $null, 'CurrentUser'))`,
    ],
    { input: b64, windowsHide: true, encoding: 'utf8' },
  ).trim();

let key: Buffer | null = null;

function masterKey(): Buffer {
  if (key) return key;
  if (fs.existsSync(KEY_FILE)) {
    key = Buffer.from(dpapi('Unprotect', fs.readFileSync(KEY_FILE, 'utf8')), 'base64');
  } else {
    key = crypto.randomBytes(32);
    fs.writeFileSync(KEY_FILE, dpapi('Protect', key.toString('base64')));
  }
  if (key.length !== 32) throw new Error('The master key is damaged; delete publisher/data/master.key and reconnect your accounts');
  return key;
}

export function encrypt(plain: string): string {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', masterKey(), iv);
  const body = Buffer.concat([c.update(plain, 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]).toString('base64');
}

export function decrypt(blob: string): string {
  const raw = Buffer.from(blob, 'base64');
  const d = crypto.createDecipheriv('aes-256-gcm', masterKey(), raw.subarray(0, 12));
  d.setAuthTag(raw.subarray(12, 28));
  return Buffer.concat([d.update(raw.subarray(28)), d.final()]).toString('utf8');
}
