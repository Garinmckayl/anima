/**
 * scripts/icon-lib/net.mjs
 * One way to ask outside services for data: a plain client name (some services refuse Node's default one), a time limit,
 * a short pause between calls to the same host, and errors in plain words. Only what the caller passes is sent.
 */
const AGENT = 'figure-tools/1.0 (node)';
const last = new Map();
const GAP = 350; // ms between calls to one host, well inside every service's published limit

export async function get(url, { accept, method = 'GET', body, headers = {}, timeout = 60000 } = {}) {
  const host = new URL(url).host;
  const wait = (last.get(host) ?? 0) + GAP - Date.now();
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  last.set(host, Date.now());
  try {
    return await fetch(url, { method, body, headers: { 'User-Agent': AGENT, ...(accept ? { Accept: accept } : {}), ...headers }, signal: AbortSignal.timeout(timeout) });
  } catch (e) {
    throw new Error(`Could not reach ${host} (${e.cause?.code ?? e.message}). Check your connection and try again.`);
  }
}
/** JSON, or null for 404. */
export async function getJson(url, options = {}) {
  const res = await get(url, { accept: 'application/json', ...options });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${new URL(url).host} answered with error ${res.status}. Try again later.`);
  return res.json();
}
export async function getText(url, options = {}) {
  const res = await get(url, options);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${new URL(url).host} answered with error ${res.status}. Try again later.`);
  return res.text();
}
export async function getBytes(url, { maxMb = 50, ...options } = {}) {
  const res = await get(url, options);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${new URL(url).host} answered with error ${res.status}. Try again later.`);
  if (Number(res.headers.get('content-length')) > maxMb * 1e6) throw new Error(`${url} is larger than ${maxMb} MB.`);
  return { data: Buffer.from(await res.arrayBuffer()), type: res.headers.get('content-type') ?? '' };
}
