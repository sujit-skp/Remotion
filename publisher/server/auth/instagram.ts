// Instagram sign-in: "Instagram API with Instagram Login" (professional accounts, no Facebook Page needed).
// Code -> short-lived token -> long-lived token (60 days), refreshed automatically before it runs out.
import crypto from 'node:crypto';
import type { Account } from '../../shared/types.ts';
import { db } from '../db.ts';
import { env } from '../env.ts';
import { decrypt, encrypt } from '../secrets.ts';

export const CALLBACK_PATH = '/api/auth/instagram/callback';
export const GRAPH = process.env.PUBLISHER_TEST_IG_API || 'https://graph.instagram.com/v25.0';
const AUTH_URL = 'https://www.instagram.com/oauth/authorize';
const TOKEN_URL = 'https://api.instagram.com/oauth/access_token';
const SCOPES = ['instagram_business_basic', 'instagram_business_content_publish'];

interface Tokens {
  access_token: string;
  expires_at: number; // ms
  issued_at: number; // ms; a long-lived token can only be refreshed once it is 24 h old
}

const appId = () => env('PUBLISHER_INSTAGRAM_APP_ID');
const appSecret = () => env('PUBLISHER_INSTAGRAM_APP_SECRET');
export const isConfigured = () => !!(appId() && appSecret());

const httpError = (status: number, message: string) => Object.assign(new Error(message), { statusCode: status });

const pending = new Map<string, { redirectUri: string; at: number }>();

/** Meta only accepts https redirect addresses, so the sign-in returns through Publisher's https listener (see tls.ts). */
export const REDIRECT_URI = process.env.PUBLISHER_INSTAGRAM_REDIRECT_URI || `https://localhost:4443${CALLBACK_PATH}`;

export function startUrl(): string {
  if (!isConfigured()) throw httpError(400, 'Add PUBLISHER_INSTAGRAM_APP_ID and PUBLISHER_INSTAGRAM_APP_SECRET to the .env file first');
  for (const [k, v] of pending) if (Date.now() - v.at > 10 * 60_000) pending.delete(k);
  const state = crypto.randomBytes(16).toString('base64url');
  const redirectUri = REDIRECT_URI;
  pending.set(state, { redirectUri, at: Date.now() });
  const q = new URLSearchParams({ client_id: appId(), redirect_uri: redirectUri, response_type: 'code', scope: SCOPES.join(','), state, force_reauth: 'true' });
  return `${AUTH_URL}?${q}`;
}

/** Meta's error JSON (several shapes) -> a readable message. */
async function metaError(res: Response, what: string) {
  const b = (await res.json().catch(() => ({}))) as { error?: { message?: string; error_user_msg?: string } | string; error_message?: string; error_description?: string };
  const msg = typeof b.error === 'object' ? b.error.error_user_msg || b.error.message : b.error_message || b.error_description || (typeof b.error === 'string' ? b.error : '');
  return httpError(res.status >= 500 ? 502 : 400, `${what}: ${msg || res.statusText}`);
}

interface Profile {
  user_id: string;
  username: string;
  name?: string;
  account_type?: string;
  profile_picture_url?: string;
  followers_count?: number;
  media_count?: number;
}

async function fetchProfile(token: string): Promise<Profile> {
  const res = await fetch(`${GRAPH}/me?fields=user_id,username,name,account_type,profile_picture_url,followers_count,media_count&access_token=${encodeURIComponent(token)}`);
  if (!res.ok) throw await metaError(res, 'Instagram');
  return (await res.json()) as Profile;
}

const toProfile = (p: Profile) => ({
  channelId: String(p.user_id),
  title: p.name || p.username,
  handle: `@${p.username}`,
  avatar: p.profile_picture_url || '',
  email: '',
  subscribers: p.followers_count ?? null,
  videos: p.media_count ?? 0,
  longUploads: 'unknown' as const,
  madeForKids: false,
  accountType: p.account_type || '',
});

const upsert = db.prepare(`
  INSERT INTO accounts (id, platform, profile, tokens, status, connected_at, checked_at) VALUES (?, 'instagram', ?, ?, 'ok', ?, ?)
  ON CONFLICT(id) DO UPDATE SET profile = excluded.profile, tokens = excluded.tokens, status = 'ok', checked_at = excluded.checked_at`);

export async function finish(code: string, state: string): Promise<string> {
  const p = pending.get(state);
  pending.delete(state);
  if (!p) throw httpError(400, 'This sign-in expired or was already used. Please click Connect again.');
  // Instagram sometimes appends "#_" to the code.
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: appId(), client_secret: appSecret(), grant_type: 'authorization_code', redirect_uri: p.redirectUri, code: code.replace(/#_$/, '') }),
  });
  if (!res.ok) throw await metaError(res, 'Instagram refused the sign-in');
  const short = (await res.json()) as { access_token: string };
  const longRes = await fetch(`https://graph.instagram.com/access_token?grant_type=ig_exchange_token&client_secret=${encodeURIComponent(appSecret())}&access_token=${encodeURIComponent(short.access_token)}`);
  if (!longRes.ok) throw await metaError(longRes, 'Instagram long-lived token');
  const long = (await longRes.json()) as { access_token: string; expires_in: number };
  const profile = await fetchProfile(long.access_token);
  if (profile.account_type && !/business|creator|media_creator/i.test(profile.account_type)) {
    throw httpError(400, `@${profile.username} is a personal account. Switch it to a Professional (Creator or Business) account in Instagram first.`);
  }
  const tokens: Tokens = { access_token: long.access_token, expires_at: Date.now() + long.expires_in * 1000, issued_at: Date.now() };
  const now = new Date().toISOString();
  const id = `instagram:${profile.user_id}`;
  upsert.run(id, JSON.stringify(toProfile(profile)), encrypt(JSON.stringify(tokens)), now, now);
  return id;
}

interface Row {
  id: string;
  profile: string;
  tokens: string;
  status: Account['status'];
  connected_at: string;
  checked_at: string;
}

const toAccount = (r: Row): Account => ({ id: r.id, platform: 'instagram', ...(JSON.parse(r.profile) as ReturnType<typeof toProfile>), status: r.status, connectedAt: r.connected_at, checkedAt: r.checked_at });

export const listAccounts = (): Account[] => (db.prepare("SELECT * FROM accounts WHERE platform = 'instagram' ORDER BY connected_at").all() as unknown as Row[]).map(toAccount);

const getRow = (id: string) => {
  const r = db.prepare("SELECT * FROM accounts WHERE id = ? AND platform = 'instagram'").get(id) as unknown as Row | undefined;
  if (!r) throw httpError(404, 'That Instagram account is not connected');
  return r;
};

export const getAccount = (id: string) => toAccount(getRow(id));

/** A valid token; refreshed (another 60 days) once it has less than 10 days left. */
export async function accessToken(id: string): Promise<string> {
  const r = getRow(id);
  const t = JSON.parse(decrypt(r.tokens)) as Tokens;
  if (t.expires_at < Date.now()) {
    db.prepare("UPDATE accounts SET status = 'reconnect' WHERE id = ?").run(id);
    throw httpError(401, `${toAccount(r).handle} needs to be connected again (the 60-day sign-in ran out)`);
  }
  if (t.expires_at - Date.now() < 10 * 86400_000 && Date.now() - t.issued_at > 86400_000) {
    const res = await fetch(`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(t.access_token)}`);
    if (res.ok) {
      const n = (await res.json()) as { access_token: string; expires_in: number };
      const next: Tokens = { access_token: n.access_token, expires_at: Date.now() + n.expires_in * 1000, issued_at: Date.now() };
      db.prepare("UPDATE accounts SET tokens = ?, status = 'ok' WHERE id = ?").run(encrypt(JSON.stringify(next)), id);
      return next.access_token;
    }
  }
  return t.access_token;
}

export async function refreshAccount(id: string): Promise<Account> {
  const token = await accessToken(id);
  const p = await fetchProfile(token);
  db.prepare("UPDATE accounts SET profile = ?, status = 'ok', checked_at = ? WHERE id = ?").run(JSON.stringify(toProfile(p)), new Date().toISOString(), id);
  return getAccount(id);
}

/** Instagram Login has no revoke call; the account is forgotten here (remove the app in Instagram settings to revoke). */
export function disconnect(id: string) {
  getRow(id);
  db.prepare('DELETE FROM accounts WHERE id = ?').run(id);
}
