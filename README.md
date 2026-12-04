# Tera Player

Paste a public TeraBox share link to watch it in the browser or download it.

## Stack
- Vite + React + TypeScript + Tailwind (frontend, `src/`)
- Lovable Cloud edge functions (`supabase/functions/`)
  - `terabox-fetch` – reads a public share and returns file info + an HLS stream URL
  - `terabox-proxy` – relays the HLS playlist/segments and builds downloads
  - `_shared/hosts.ts` – the single allowlist of TeraBox domains; every outbound request and redirect hop is checked against it

## Configuration
- `TERABOX_NDUS` (optional backend secret): a TeraBox session cookie. Store it only as a backend secret; never commit it or put it in a `VITE_` variable. It is only sent to allowlisted TeraBox hosts.
- `.env` holds only the public project URL and publishable key.

## Scripts
- `npm run dev` / `npm run build` – plain Vite, no pre-build scripts
- `npm test` – Vitest (mocked backend, synthetic data, no network)
- Edge function tests: `supabase/functions/_shared/hosts_test.ts` (Deno)

## Known limits
- TeraBox has no official API; changes on their side can break playback.
- Private, deleted or password-protected shares are not supported.
- The backend has no built-in rate limiting yet; the proxy caps segment count and download size and times out upstream calls.
- Downloads are saved as `.ts` (MPEG-TS) files.
