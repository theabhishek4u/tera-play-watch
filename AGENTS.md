# Architecture rules
- Use global semantic color tokens and shared Button variants for all page controls so the UI remains consistent when the theme changes.
- Keep the player fetch and stream integration separate from presentation-only redesigns so visual changes do not alter playback behavior.- Play TeraBox videos through the share's HLS streaming URL (signed with the thumbnail's sign/time) relayed by terabox-proxy `mode=m3u8`, because direct dlinks are blocked by TeraBox verify_v2.
- terabox-proxy only relays https TeraBox-family hosts, so it cannot be abused as an open proxy.
- Landing sections fade in via the shared Reveal component, so scroll animation stays consistent and respects reduced-motion.
- Every outbound TeraBox request in edge functions goes through `_shared/hosts.ts` (`parseAllowedUrl`/`safeFetch`), so hosts and every redirect hop match one exact-suffix allowlist and the session cookie never leaves TeraBox.
- No third-party TeraBox resolver APIs: pasted share links must not be sent to unvetted services.
- package.json scripts run plain Vite with no pre-build script; config files must stay minimal and readable, since hidden code was once appended to them.
