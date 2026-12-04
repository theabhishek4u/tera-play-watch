// Client-side pre-check; the backend re-validates with the same domain list.
export const TERABOX_DOMAINS = [
  "terabox.com", "terabox.app", "terabox.fun", "teraboxapp.com", "teraboxlink.com",
  "teraboxshare.com", "1024tera.com", "1024terabox.com", "freeterabox.com",
  "4funbox.com", "mirrobox.com", "nephobox.com", "momerybox.com", "tibibox.com", "dubox.com",
];

export function isTeraBoxUrl(raw: string): boolean {
  let u: URL;
  try { u = new URL(raw.trim()); } catch { return false; }
  if (u.protocol !== "https:" && u.protocol !== "http:") return false;
  const h = u.hostname.toLowerCase();
  return TERABOX_DOMAINS.some((d) => h === d || h.endsWith("." + d));
}
