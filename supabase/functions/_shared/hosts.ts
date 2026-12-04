// Vetted TeraBox-family domains. A host is allowed only if it equals one of
// these or is a subdomain of one (suffix match on a dot boundary).
export const ALLOWED_DOMAINS = [
  'terabox.com', 'terabox.app', 'terabox.fun', 'teraboxapp.com', 'teraboxcdn.com',
  'teraboxlink.com', 'teraboxshare.com', '1024tera.com', '1024terabox.com',
  'freeterabox.com', '4funbox.com', 'mirrobox.com', 'nephobox.com',
  'momerybox.com', 'tibibox.com', 'dubox.com',
];

export function isAllowedHost(host: string): boolean {
  const h = host.toLowerCase().replace(/\.$/, '');
  return ALLOWED_DOMAINS.some((d) => h === d || h.endsWith('.' + d));
}

export function parseAllowedUrl(raw: string): URL | null {
  let u: URL;
  try { u = new URL(raw); } catch { return null; }
  if (u.protocol !== 'https:' || u.username || u.password || u.port) return null;
  return isAllowedHost(u.hostname) ? u : null;
}

// fetch that follows redirects manually and re-validates every hop.
export async function safeFetch(url: string, init: RequestInit = {}, maxHops = 5, timeoutMs = 20000): Promise<Response> {
  let current = url;
  for (let i = 0; i <= maxHops; i++) {
    if (!parseAllowedUrl(current)) throw new Error('blocked_host');
    const res = await fetch(current, { ...init, redirect: 'manual', signal: AbortSignal.timeout(timeoutMs) });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location');
      await res.body?.cancel();
      if (!loc) throw new Error('bad_redirect');
      current = new URL(loc, current).toString();
      continue;
    }
    return res;
  }
  throw new Error('too_many_redirects');
}
