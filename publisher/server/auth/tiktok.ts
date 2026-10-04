// TikTok sign-in (Login Kit for Desktop: localhost redirect + PKCE with a hex SHA-256 challenge).
// Access tokens last 24 h and are refreshed with the refresh token (valid for a year).
import crypto from 'node:crypto';
import type { Account } from '../../shared/types.ts';
import { db } from '../db.ts';
import { env } from '../env.ts';
import { decrypt, encrypt } from '../secrets.ts';

export const CALLBACK_PATH = '/api/auth/tiktok/callback';
export const API = process.env.PUBLISHER_TEST_TT_API || 'https://open.tiktokapis.com/v2';
const AUTH_URL = 'https://www.tiktok.com/v2/auth/authorize/';
const SCOPES = ['user.info.basic', 'video.upload', 'video.publish'];

interface Tokens {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  refresh_expires_at: number;
  open_id: string;
}

const clientKey = () => env('PUBLISHER_TIKTOK_CLIENT_KEY');
const clientSecret = () => env('PUBLISHER_TIKTOK_CLIENT_SECRET');
export const isConfigured = () => !!(clientKey() && clientSecret());
const httpError = (status: number, message: string) => Object.assign(new Error(message), { statusCode: status });

const pending = new Map<string, { verifier: string; redirectUri: string; at: number }>();

export function startUrl(origin: string): string {
  if (!isConfigured()) throw httpError(400, 'Add PUBLISHER_TIKTOK_CLIENT_KEY and PUBLISHER_TIKTOK_CLIENT_SECRET to the .env file first');
  for (const [k, v] of pending) if (Date.now() - v.at > 10 * 60_000) pending.delete(k);
  const state = crypto.randomBytes(16).toString('base64url');
  const verifier = crypto.randomBytes(48).toString('base64url');
  const redirectUri = origin + CALLBACK_PATH;
  pending.set(state, { verifier, redirectUri, at: Date.now() });
  const q = new URLSearchParams({
    client_key: clientKey(),
    scope: SCOPES.join(','),
    response_type: 'code',
    redirect_uri: redirectUri,
    state,
    code_challenge: crypto.createHash('sha256').update(verifier).digest('hex'), // TikTok desktop: hex-encoded
    code_challenge_method: 'S256',
  });
  return `${AUTH_URL}?${q}`;
}

/** TikTok's error shapes -> one readable message. */
export async function ttError(res: Response, what: string) {
  const b = (await res.json().catch(() => ({}))) as { error?: { code?: string; message?: string } | string; error_description?: string; message?: string };
  const e = typeof b.error === 'object' ? b.error : undefined;
  const msg = e?.message || b.error_description || (typeof b.error === 'string' ? b.error : '') || b.message || res.statusText;
  return Object.assign(httpError(res.status >= 500 ? 502 : 400, `${what}: ${msg}${e?.code && e.code !== 'ok' ? ` (${e.code})` : ''}`), { ttCode: e?.code });
}

async function tokenRequest(body: Record<string, string>) {
  const res = await fetch(`${API}/oauth/token/`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(body) });
  const data = (await res.json().catch(() => ({}))) as Record<string, string | number>;
  if (!res.ok || data.error) throw httpError(400, `TikTok refused the sign-in: ${data.error_description || data.error || res.statusText}`);
  return data;
}

interface UserInfo {
  open_id: string;
  display_name?: string;
  avatar_url?: string;
}

async function fetchUser(token: string): Promise<UserInfo> {
  const res = await fetch(`${API}/user/info/?fields=open_id,display_name,avatar_url`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw await ttError(res, 'TikTok');
  return ((await res.json()) as { data: { user: UserInfo } }).data.user;
}

const toProfile = (u: UserInfo) => ({
  channelId: u.open_id,
  title: u.display_name || 'TikTok account',
  handle: 'TikTok',
  avatar: u.avatar_url || '',
  email: '',
  subscribers: null,
  videos: 0,
  longUploads: 'unknown' as const,
  madeForKids: false,
});

const toTokens = (t: Record<string, string | number>): Tokens => ({
  access_token: String(t.access_token),
  refresh_token: String(t.refresh_token),
  expires_at: Date.now() + Number(t.expires_in) * 1000,
  refresh_expires_at: Date.now() + Number(t.refresh_expires_in || 31536000) * 1000,
  open_id: String(t.open_id),
});

const upsert = db.prepare(`
  INSERT INTO accounts (id, platform, profile, tokens, status, connected_at, checked_at) VALUES (?, 'tiktok', ?, ?, 'ok', ?, ?)
  ON CONFLICT(id) DO UPDATE SET profile = excluded.profile, tokens = excluded.tokens, status = 'ok', checked_at = excluded.checked_at`);

export async function finish(code: string, state: string): Promise<string> {
  const p = pending.get(state);
  pending.delete(state);
  if (!p) throw httpError(400, 'This sign-in expired or was already used. Please click Connect again.');
  const t = toTokens(await tokenRequest({ client_key: clientKey(), client_secret: clientSecret(), code, grant_type: 'authorization_code', redirect_uri: p.redirectUri, code_verifier: p.verifier }));
  const user = await fetchUser(t.access_token);
  const now = new Date().toISOString();
  const id = `tiktok:${t.open_id}`;
  upsert.run(id, JSON.stringify(toProfile(user)), encrypt(JSON.stringify(t)), now, now);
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

const toAccount = (r: Row): Account => ({ id: r.id, platform: 'tiktok', ...(JSON.parse(r.profile) as ReturnType<typeof toProfile>), status: r.status, connectedAt: r.connected_at, checkedAt: r.checked_at });
export const listAccounts = (): Account[] => (db.prepare("SELECT * FROM accounts WHERE platform = 'tiktok' ORDER BY connected_at").all() as unknown as Row[]).map(toAccount);

const getRow = (id: string) => {
  const r = db.prepare("SELECT * FROM accounts WHERE id = ? AND platform = 'tiktok'").get(id) as unknown as Row | undefined;
  if (!r) throw httpError(404, 'That TikTok account is not connected');
  return r;
};
export const getAccount = (id: string) => toAccount(getRow(id));

/** A valid access token, refreshed when it is about to expire. */
export async function accessToken(id: string): Promise<string> {
  const r = getRow(id);
  const t = JSON.parse(decrypt(r.tokens)) as Tokens;
  if (t.expires_at - Date.now() > 5 * 60_000) return t.access_token;
  try {
    const n = toTokens(await tokenRequest({ client_key: clientKey(), client_secret: clientSecret(), grant_type: 'refresh_token', refresh_token: t.refresh_token }));
    db.prepare("UPDATE accounts SET tokens = ?, status = 'ok' WHERE id = ?").run(encrypt(JSON.stringify(n)), id);
    return n.access_token;
  } catch (e) {
    db.prepare("UPDATE accounts SET status = 'reconnect' WHERE id = ?").run(id);
    throw httpError(401, `${toAccount(r).title} needs to be connected again (${(e as Error).message})`);
  }
}

export async function refreshAccount(id: string): Promise<Account> {
  const u = await fetchUser(await accessToken(id));
  db.prepare("UPDATE accounts SET profile = ?, status = 'ok', checked_at = ? WHERE id = ?").run(JSON.stringify(toProfile(u)), new Date().toISOString(), id);
  return getAccount(id);
}

/** Revokes Publisher's access at TikTok and forgets the account. */
export async function disconnect(id: string) {
  const r = getRow(id);
  try {
    const t = JSON.parse(decrypt(r.tokens)) as Tokens;
    await fetch(`${API}/oauth/revoke/`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_key: clientKey(), client_secret: clientSecret(), token: t.access_token }) });
  } catch {}
  db.prepare('DELETE FROM accounts WHERE id = ?').run(id);
}

export interface CreatorInfo {
  creator_avatar_url: string;
  creator_username: string;
  creator_nickname: string;
  privacy_level_options: string[];
  comment_disabled: boolean;
  duet_disabled: boolean;
  stitch_disabled: boolean;
  max_video_post_duration_sec: number;
}

/** What this creator may post right now (TikTok requires apps to check this before every direct post). */
export async function creatorInfo(id: string): Promise<CreatorInfo> {
  const token = await accessToken(id);
  const res = await fetch(`${API}/post/publish/creator_info/query/`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json; charset=UTF-8' }, body: '{}' });
  const data = (await res.clone().json().catch(() => ({}))) as { data?: CreatorInfo; error?: { code?: string } };
  if (!res.ok || (data.error?.code && data.error.code !== 'ok')) {
    const e = await ttError(res, 'TikTok');
    const code = (e as { ttCode?: string }).ttCode;
    if (code === 'spam_risk_too_many_posts') throw httpError(429, 'TikTok says this account has posted too much today. Try again later.');
    if (code === 'spam_risk_user_banned_from_posting') throw httpError(403, 'TikTok is not letting this account post right now.');
    throw e;
  }
  return data.data!;
}
