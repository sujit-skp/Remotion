// Facebook Pages sign-in (Facebook Login / Facebook Login for Business). The person signs in, picks the Pages,
// and Publisher keeps one Page access token per Page (tokens from a long-lived user token don't expire).
import crypto from 'node:crypto';
import type { Account } from '../../shared/types.ts';
import { db } from '../db.ts';
import { env } from '../env.ts';
import { decrypt, encrypt } from '../secrets.ts';

export const CALLBACK_PATH = '/api/auth/facebook/callback';
export const REDIRECT_URI = process.env.PUBLISHER_FACEBOOK_REDIRECT_URI || `https://localhost:4443${CALLBACK_PATH}`;
export const GRAPH = process.env.PUBLISHER_TEST_FB_API || 'https://graph.facebook.com/v25.0';
const SCOPES = ['pages_show_list', 'pages_read_engagement', 'pages_manage_posts'];

const appId = () => env('PUBLISHER_FACEBOOK_APP_ID');
const appSecret = () => env('PUBLISHER_FACEBOOK_APP_SECRET');
/** Facebook Login for Business uses a "configuration" (set up in the Meta app) instead of a scope list. */
const configId = () => env('PUBLISHER_FACEBOOK_CONFIG_ID');
export const isConfigured = () => !!(appId() && appSecret());

const httpError = (status: number, message: string) => Object.assign(new Error(message), { statusCode: status });
const pending = new Map<string, number>();

export function startUrl(): string {
  if (!isConfigured()) throw httpError(400, 'Add PUBLISHER_FACEBOOK_APP_ID and PUBLISHER_FACEBOOK_APP_SECRET to the .env file first');
  for (const [k, at] of pending) if (Date.now() - at > 10 * 60_000) pending.delete(k);
  const state = crypto.randomBytes(16).toString('base64url');
  pending.set(state, Date.now());
  const q = new URLSearchParams({ client_id: appId(), redirect_uri: REDIRECT_URI, response_type: 'code', state });
  if (configId()) q.set('config_id', configId());
  else q.set('scope', SCOPES.join(','));
  return `https://www.facebook.com/v25.0/dialog/oauth?${q}`;
}

export async function fbError(res: Response, what: string) {
  const b = (await res.json().catch(() => ({}))) as { error?: { message?: string; error_user_msg?: string; code?: number } };
  return Object.assign(httpError(res.status >= 500 ? 502 : 400, `${what}: ${b.error?.error_user_msg || b.error?.message || res.statusText}`), { fbCode: b.error?.code });
}

interface PageRow {
  id: string;
  name: string;
  access_token: string;
  category?: string;
  picture?: { data?: { url?: string } };
  followers_count?: number;
  fan_count?: number;
}

const toProfile = (p: PageRow) => ({
  channelId: p.id,
  title: p.name,
  handle: p.category || 'Facebook Page',
  avatar: p.picture?.data?.url || '',
  email: '',
  subscribers: p.followers_count ?? p.fan_count ?? null,
  videos: 0,
  longUploads: 'unknown' as const,
  madeForKids: false,
});

const upsert = db.prepare(`
  INSERT INTO accounts (id, platform, profile, tokens, status, connected_at, checked_at) VALUES (?, 'facebook', ?, ?, 'ok', ?, ?)
  ON CONFLICT(id) DO UPDATE SET profile = excluded.profile, tokens = excluded.tokens, status = 'ok', checked_at = excluded.checked_at`);

/** Finishes the sign-in and stores every Page the person allowed. Returns the first Page's account id. */
export async function finish(code: string, state: string): Promise<string> {
  if (!pending.delete(state)) throw httpError(400, 'This sign-in expired or was already used. Please click Connect again.');
  const q = (p: Record<string, string>) => new URLSearchParams(p).toString();
  const shortRes = await fetch(`${GRAPH}/oauth/access_token?${q({ client_id: appId(), client_secret: appSecret(), redirect_uri: REDIRECT_URI, code })}`);
  if (!shortRes.ok) throw await fbError(shortRes, 'Facebook refused the sign-in');
  const short = (await shortRes.json()) as { access_token: string };
  const longRes = await fetch(`${GRAPH}/oauth/access_token?${q({ grant_type: 'fb_exchange_token', client_id: appId(), client_secret: appSecret(), fb_exchange_token: short.access_token })}`);
  const userToken = longRes.ok ? ((await longRes.json()) as { access_token: string }).access_token : short.access_token;
  const pagesRes = await fetch(`${GRAPH}/me/accounts?fields=id,name,access_token,category,picture{url},followers_count,fan_count&limit=100&access_token=${encodeURIComponent(userToken)}`);
  if (!pagesRes.ok) throw await fbError(pagesRes, 'Could not list your Pages');
  const pages = ((await pagesRes.json()) as { data?: PageRow[] }).data ?? [];
  if (!pages.length) throw httpError(400, 'No Facebook Pages were shared. Connect again and tick your Page (Facebook only allows posting to Pages, not personal profiles).');
  const now = new Date().toISOString();
  for (const p of pages) upsert.run(`facebook:${p.id}`, JSON.stringify(toProfile(p)), encrypt(JSON.stringify({ access_token: p.access_token })), now, now);
  return `facebook:${pages[0].id}`;
}

interface Row {
  id: string;
  profile: string;
  tokens: string;
  status: Account['status'];
  connected_at: string;
  checked_at: string;
}

const toAccount = (r: Row): Account => ({ id: r.id, platform: 'facebook', ...(JSON.parse(r.profile) as ReturnType<typeof toProfile>), status: r.status, connectedAt: r.connected_at, checkedAt: r.checked_at });
export const listAccounts = (): Account[] => (db.prepare("SELECT * FROM accounts WHERE platform = 'facebook' ORDER BY connected_at").all() as unknown as Row[]).map(toAccount);

const getRow = (id: string) => {
  const r = db.prepare("SELECT * FROM accounts WHERE id = ? AND platform = 'facebook'").get(id) as unknown as Row | undefined;
  if (!r) throw httpError(404, 'That Facebook Page is not connected');
  return r;
};
export const getAccount = (id: string) => toAccount(getRow(id));
export const pageToken = (id: string) => (JSON.parse(decrypt(getRow(id).tokens)) as { access_token: string }).access_token;

/** Marks the Page as needing a new sign-in when Facebook says the token is no longer valid (error 190). */
export const markReconnect = (id: string) => db.prepare("UPDATE accounts SET status = 'reconnect' WHERE id = ?").run(id);

export async function refreshAccount(id: string): Promise<Account> {
  const res = await fetch(`${GRAPH}/${id.replace(/^facebook:/, '')}?fields=id,name,category,picture{url},followers_count,fan_count&access_token=${encodeURIComponent(pageToken(id))}`);
  if (!res.ok) {
    const err = await fbError(res, 'Facebook');
    if ((err as { fbCode?: number }).fbCode === 190) markReconnect(id);
    throw err;
  }
  const p = (await res.json()) as PageRow;
  db.prepare("UPDATE accounts SET profile = ?, status = 'ok', checked_at = ? WHERE id = ?").run(JSON.stringify(toProfile({ ...p, access_token: '' })), new Date().toISOString(), id);
  return getAccount(id);
}

export function disconnect(id: string) {
  getRow(id);
  db.prepare('DELETE FROM accounts WHERE id = ?').run(id);
}
