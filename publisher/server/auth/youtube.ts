// YouTube sign-in: Google OAuth 2.0 (authorization code + PKCE), channel lookup, token refresh, disconnect.
import crypto from 'node:crypto';
import type { Account } from '../../shared/types.ts';
import { db } from '../db.ts';
import { env } from '../env.ts';
import { decrypt, encrypt } from '../secrets.ts';

export const CALLBACK_PATH = '/api/auth/youtube/callback';
const AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const REVOKE_URL = 'https://oauth2.googleapis.com/revoke';
const API = 'https://www.googleapis.com/youtube/v3';

/** upload: videos.insert · force-ssl: thumbnails, captions, playlists, reading the channel · openid+email: show which Google account. */
const SCOPES = ['openid', 'email', 'https://www.googleapis.com/auth/youtube.upload', 'https://www.googleapis.com/auth/youtube.force-ssl'];

interface Tokens {
  access_token: string;
  refresh_token: string;
  expires_at: number; // ms
  scope: string;
}

const clientId = () => env('PUBLISHER_GOOGLE_CLIENT_ID');
const clientSecret = () => env('PUBLISHER_GOOGLE_CLIENT_SECRET');
export const isConfigured = () => !!(clientId() && clientSecret());

const httpError = (status: number, message: string) => Object.assign(new Error(message), { statusCode: status });

// Sign-ins in progress: state -> PKCE verifier. They expire after 10 minutes.
const pending = new Map<string, { verifier: string; redirectUri: string; at: number }>();

export function startUrl(origin: string): string {
  if (!isConfigured()) throw httpError(400, 'Add PUBLISHER_GOOGLE_CLIENT_ID and PUBLISHER_GOOGLE_CLIENT_SECRET to the .env file first');
  for (const [k, v] of pending) if (Date.now() - v.at > 10 * 60_000) pending.delete(k);
  const state = crypto.randomBytes(16).toString('base64url');
  const verifier = crypto.randomBytes(48).toString('base64url');
  const redirectUri = origin + CALLBACK_PATH;
  pending.set(state, { verifier, redirectUri, at: Date.now() });
  const q = new URLSearchParams({
    client_id: clientId(),
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: SCOPES.join(' '),
    access_type: 'offline', // gives a refresh token, so the channel stays connected
    prompt: 'select_account consent', // always let the user pick the account / brand channel
    include_granted_scopes: 'true',
    state,
    code_challenge: crypto.createHash('sha256').update(verifier).digest('base64url'),
    code_challenge_method: 'S256',
  });
  return `${AUTH_URL}?${q}`;
}

async function tokenRequest(body: Record<string, string>) {
  const res = await fetch(TOKEN_URL, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(body) });
  const data = (await res.json().catch(() => ({}))) as Record<string, string | number>;
  if (!res.ok) throw httpError(400, `Google refused the sign-in: ${data.error_description || data.error || res.statusText}`);
  return data;
}

interface ChannelResource {
  id: string;
  snippet: { title: string; customUrl?: string; thumbnails?: Record<string, { url: string }> };
  statistics?: { subscriberCount?: string; hiddenSubscriberCount?: boolean; videoCount?: string };
  status?: { longUploadsStatus?: string; madeForKids?: boolean };
}

async function fetchChannels(accessToken: string): Promise<ChannelResource[]> {
  const res = await fetch(`${API}/channels?part=snippet,statistics,status&mine=true`, { headers: { Authorization: `Bearer ${accessToken}` } });
  const data = (await res.json().catch(() => ({}))) as { items?: ChannelResource[]; error?: { message: string } };
  if (!res.ok) throw httpError(res.status, `YouTube: ${data.error?.message || res.statusText}`);
  return data.items || [];
}

const emailFromIdToken = (idToken: string | undefined) => {
  try {
    return (JSON.parse(Buffer.from(String(idToken).split('.')[1], 'base64url').toString()) as { email?: string }).email || '';
  } catch {
    return '';
  }
};

const toProfile = (c: ChannelResource, email: string) => ({
  channelId: c.id,
  title: c.snippet.title,
  handle: c.snippet.customUrl || '',
  avatar: c.snippet.thumbnails?.medium?.url || c.snippet.thumbnails?.default?.url || '',
  email,
  subscribers: c.statistics?.hiddenSubscriberCount ? null : Number(c.statistics?.subscriberCount ?? 0),
  videos: Number(c.statistics?.videoCount ?? 0),
  longUploads: (['allowed', 'eligible', 'disallowed'].includes(c.status?.longUploadsStatus || '') ? c.status!.longUploadsStatus : 'unknown') as Account['longUploads'],
  madeForKids: !!c.status?.madeForKids,
});

type Profile = ReturnType<typeof toProfile>;

const upsert = db.prepare(`
  INSERT INTO accounts (id, platform, profile, tokens, status, connected_at, checked_at) VALUES (?, 'youtube', ?, ?, 'ok', ?, ?)
  ON CONFLICT(id) DO UPDATE SET profile = excluded.profile, tokens = excluded.tokens, status = 'ok', checked_at = excluded.checked_at`);

/** Finishes a sign-in: swaps the code for tokens, looks up the channel and stores both. Returns the channel id. */
export async function finish(code: string, state: string): Promise<string> {
  const p = pending.get(state);
  pending.delete(state);
  if (!p) throw httpError(400, 'This sign-in expired or was already used. Please click Connect again.');
  const t = await tokenRequest({ code, client_id: clientId(), client_secret: clientSecret(), redirect_uri: p.redirectUri, grant_type: 'authorization_code', code_verifier: p.verifier });
  if (!t.refresh_token) throw httpError(400, 'Google did not return a long-lived sign-in. Remove Publisher at myaccount.google.com/permissions and connect again.');
  const channels = await fetchChannels(String(t.access_token));
  if (!channels.length) throw httpError(400, 'This Google account has no YouTube channel. Pick the account (or brand account) that owns the channel.');
  const email = emailFromIdToken(t.id_token as string);
  const tokens: Tokens = { access_token: String(t.access_token), refresh_token: String(t.refresh_token), expires_at: Date.now() + Number(t.expires_in) * 1000, scope: String(t.scope) };
  const now = new Date().toISOString();
  const c = channels[0];
  upsert.run(`youtube:${c.id}`, JSON.stringify(toProfile(c, email)), encrypt(JSON.stringify(tokens)), now, now);
  return c.id;
}

interface Row {
  id: string;
  profile: string;
  tokens: string;
  status: Account['status'];
  connected_at: string;
  checked_at: string;
}

const toAccount = (r: Row): Account => ({ id: r.id, platform: 'youtube', ...(JSON.parse(r.profile) as Profile), status: r.status, connectedAt: r.connected_at, checkedAt: r.checked_at });

export const getAccount = (id: string): Account => toAccount(getRow(id));

export const listAccounts = (): Account[] => (db.prepare("SELECT * FROM accounts WHERE platform = 'youtube' ORDER BY connected_at").all() as unknown as Row[]).map(toAccount);

const getRow = (id: string) => {
  const r = db.prepare("SELECT * FROM accounts WHERE id = ? AND platform = 'youtube'").get(id) as unknown as Row | undefined;
  if (!r) throw httpError(404, 'That channel is not connected');
  return r;
};

/** A valid access token for the account, refreshed when it is about to expire. */
export async function accessToken(id: string, force = false): Promise<string> {
  const r = getRow(id);
  const t = JSON.parse(decrypt(r.tokens)) as Tokens;
  if (!force && t.expires_at - Date.now() > 60_000) return t.access_token;
  try {
    const n = await tokenRequest({ refresh_token: t.refresh_token, client_id: clientId(), client_secret: clientSecret(), grant_type: 'refresh_token' });
    const next: Tokens = { ...t, access_token: String(n.access_token), expires_at: Date.now() + Number(n.expires_in) * 1000, refresh_token: String(n.refresh_token || t.refresh_token) };
    db.prepare("UPDATE accounts SET tokens = ?, status = 'ok' WHERE id = ?").run(encrypt(JSON.stringify(next)), id);
    return next.access_token;
  } catch (e) {
    // invalid_grant: revoked, password changed, or the 7-day limit of a "Testing" app
    db.prepare("UPDATE accounts SET status = 'reconnect' WHERE id = ?").run(id);
    throw httpError(401, `${toAccount(r).title} needs to be connected again (${(e as Error).message.replace(/^Google refused the sign-in: /, '')})`);
  }
}

/** Re-reads the channel (name, avatar, counts, long-upload permission); also proves the sign-in still works. */
export async function refreshAccount(id: string): Promise<Account> {
  const r = getRow(id);
  const token = await accessToken(id);
  const [c] = await fetchChannels(token);
  if (!c) throw httpError(400, 'The channel was not found');
  const old = JSON.parse(r.profile) as Profile;
  db.prepare("UPDATE accounts SET profile = ?, status = 'ok', checked_at = ? WHERE id = ?").run(JSON.stringify(toProfile(c, old.email)), new Date().toISOString(), id);
  return toAccount(getRow(id));
}

/** Revokes Publisher's access at Google and forgets the account. */
export async function disconnect(id: string) {
  const r = getRow(id);
  try {
    const t = JSON.parse(decrypt(r.tokens)) as Tokens;
    await fetch(`${REVOKE_URL}?token=${encodeURIComponent(t.refresh_token)}`, { method: 'POST' });
  } catch {
    // forget it locally even if Google can't be reached
  }
  db.prepare('DELETE FROM accounts WHERE id = ?').run(id);
}
