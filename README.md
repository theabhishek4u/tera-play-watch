# Tera Player

**A clean, lightweight web player for public TeraBox video shares.**

Paste a supported share link, watch the available video in your browser, or download it when TeraBox provides a playable file or stream. No player account is required.

[Website](https://tera-play-watch.lovable.app) · [Support](https://tera-play-watch.lovable.app/support) · [Privacy](https://tera-play-watch.lovable.app/privacy) · [Terms](https://tera-play-watch.lovable.app/terms)

> Tera Player is an independent tool, not affiliated with or endorsed by TeraBox. Use it only for personal, non-commercial purposes and for videos you own or have permission to use. A public link is not permission to copy its content.

## Contents

- [Features](#features)
- [How to use](#how-to-use)
- [Supported share links](#supported-share-links)
- [Run locally](#run-locally)
- [Configuration and secrets](#configuration-and-secrets)
- [Architecture](#architecture)
- [Checks and scripts](#checks-and-scripts)
- [Deployment and GitHub sync](#deployment-and-github-sync)
- [Limitations and troubleshooting](#limitations-and-troubleshooting)
- [Support and privacy](#support-and-privacy)

## Features

- Browser video playback using HLS streaming, with direct-file fallback when available.
- File selection for shares containing multiple files.
- Download progress, cancellation and retry for downloads handled inside the page.
- Clear link and playback errors, with **Try again** and **Open on TeraBox** options.
- Light and dark themes, with a saved preference and animated theme switch.
- Mobile-friendly navigation and layouts for phones, tablets and laptops.
- Animated three-step walkthrough and scroll reveals that respect reduced-motion preferences.
- Supported-link cards with distinct letter icons above each domain name.
- Dedicated Privacy, Terms and Support pages.

## How to use

1. Copy the full **public TeraBox share link**, starting with `https://`.
2. Paste it into the **TeraBox video URL** field and select **Watch video**.
3. If the share contains multiple files, select the video you want.
4. Use the video's controls to watch, or select **Download** to save the available file.
5. If playback fails, try again or open the original share on TeraBox.

Never enter your TeraBox password or session cookie into the player. Private, deleted, expired or password-protected shares may not work.

## Supported share links

| | | |
| --- | --- | --- |
| `terabox.com` | `terabox.app` | `terabox.fun` |
| `teraboxapp.com` | `teraboxlink.com` | `teraboxshare.com` |
| `1024tera.com` | `1024terabox.com` | `freeterabox.com` |
| `4funbox.com` | `mirrobox.com` | `nephobox.com` |
| `momerybox.com` | `tibibox.com` | `dubox.com` |

These are TeraBox-family share addresses, **not separate video platforms**. YouTube and other unrelated video services are not supported. An accepted domain does not guarantee that a particular share is accessible or playable.

## Run locally

### Prerequisites

- [Bun](https://bun.sh/) installed.
- A local copy of this repository.
- Public connection settings for the project's Lovable Cloud backend.
- Deployed `terabox-fetch` and `terabox-proxy` functions for real playback.

From the repository directory:

```bash
bun install
bun run dev
```

Open **http://localhost:8080**. Vite serves the frontend; it does not run the cloud functions locally. Without a configured, deployed backend, you can view the interface but cannot fetch real TeraBox videos.

For a production frontend bundle:

```bash
bun run build
bun run preview
```

The build output is written to `dist/`. Use the preview address printed by Vite.

## Configuration and secrets

| Setting | Where it belongs | Purpose |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Public frontend environment | Lovable Cloud service address used by the generated client. |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Public frontend environment | Publishable client key; not an administrator credential. |
| `VITE_SUPABASE_PROJECT_ID` | Public frontend environment | Used by the player to construct relay requests. |
| `TERABOX_NDUS` | Private cloud function secret | Operator-managed TeraBox session used for upstream requests. |

The existing `VITE_SUPABASE_*` identifiers are generated connection settings for Lovable Cloud. Lovable manages `.env` and the generated client files; do not hand-edit those files in the editor. For a separate deployment, configure the public settings in your hosting environment.

Set `TERABOX_NDUS` through **Project Settings → Secrets**. Some public-share requests can work without it, but a valid session can be necessary for upstream access. An expired session can cause playback or download failures.

**Security precautions:**

- Never commit session cookies, private keys or passwords.
- Never place a private credential in a `VITE_` variable: these values are included in browser code.
- Do not log credentials or send pasted share links to unvetted resolver services.
- Keep the TeraBox host allowlist and redirect validation intact when changing relay code.
- Keep development and build scripts plain Vite; do not add hidden initialization or pre-build execution.

## Architecture

```text
Browser: React interface
   |
   | public share link
   v
Lovable Cloud: terabox-fetch
   | requests share metadata from TeraBox
   v
File details + playback/download URLs
   |
   v
Browser player / download controls
   |
   v
Lovable Cloud: terabox-proxy <--> TeraBox media
```

Thumbnails may load directly from TeraBox. The relay processes media requests; the app does not maintain a permanent video library or saved watch history.

### Technology

| Area | Tools |
| --- | --- |
| Frontend | React 18, TypeScript, Vite 5 |
| Navigation | React Router 6 |
| Interface | Tailwind CSS 3, shadcn/ui, Radix UI, Lucide icons |
| Themes | next-themes |
| Video | hls.js and native browser video controls |
| Backend | Lovable Cloud edge functions using Deno |
| Frontend tests | Vitest, Testing Library, jsdom |

### Project structure

```text
src/
  components/              Landing sections, player, navigation and shared UI
  pages/                   Home, Privacy, Terms, Support and Not Found
  lib/                     Link validation, download helpers and utilities
  integrations/supabase/   Generated Lovable Cloud client and types
  test/                    Frontend test setup
  App.tsx                  Providers and page navigation
  index.css                Shared theme tokens and styles
supabase/functions/
  terabox-fetch/           Reads share metadata and discovers media URLs
  terabox-proxy/           Relays playlists/files and assembles stream downloads
  _shared/                 Host validation and safe-fetch helpers
roadmap.md                 Current launch tasks and remaining blockers
```

## Checks and scripts

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the Vite development server. |
| `bun run build` | Create the production frontend bundle. |
| `bun run build:dev` | Build using Vite's development mode. |
| `bun run preview` | Preview the built frontend. |
| `bun run test -- --maxWorkers=2` | Run frontend tests with capped workers. |
| `bun run test:watch` | Run tests in watch mode. |
| `bun run lint` | Run ESLint. |

Frontend player tests use synthetic links and mocked cloud responses; they do not prove real TeraBox availability or full-length playback.

To run the shared host-validation tests, install Deno separately and run:

```bash
deno test supabase/functions/_shared/hosts_test.ts
```

## Deployment and GitHub sync

- In Lovable, use **Publish** to update the public website. Saving code is not the same as publishing.
- A connected GitHub repository receives saved commits through Lovable's Git sync. Check the connection and synced branch in **Project settings → Git**.
- If the connection reports divergence, resolve it before merging older code back into the synced branch.
- Git sync alone does not deploy Lovable Cloud function changes; deploy changed functions separately through Lovable.
- For another frontend host, publish `dist/`, configure the public environment settings before building, and enable SPA fallback to `index.html` for `/privacy`, `/terms` and `/support`.
- Hosting the frontend elsewhere still requires a working backend and cloud functions.

## Limitations and troubleshooting

| Situation | What to know or try |
| --- | --- |
| Link is rejected | Copy the complete HTTPS share link from a supported domain. |
| Video does not load | Check that the share is public and still accessible on TeraBox, then try again. |
| Video stops early | TeraBox may return only part of the video. Full-length playback is not guaranteed; open the original share. |
| Download saves as `.ts` | HLS stream downloads use MPEG-TS. A direct-file download can retain the original filename. Try VLC or another compatible player. |
| Large download has no page progress | Files reported above 300 MB go to the browser's download manager; page progress and Cancel are unavailable for that path. |
| “Download started” appears | This confirms handoff, not completion. Check your browser's downloads and the saved file. |
| Repeated upstream failures | TeraBox may have changed its behavior, restricted the share or expired the operator's session. |

The stream-download relay caps playlists at **2,000 segments** and assembled downloads at **2 GiB**. These are implementation limits, not a promise that every smaller download will succeed. Playback quality, availability and the complete video depend on TeraBox.

Full-video/partial-video detection remains unverified; see [roadmap.md](roadmap.md) for the outstanding public test-link requirement.

## Support and privacy

Contact **[theabhishekyt@gmail.com](mailto:theabhishekyt@gmail.com)** for player issues or privacy requests. Describe the problem and any visible error; do not send passwords, session cookies or private account details.

The operator's support policy is to retain messages and attachments for **30 days after resolution**, then delete them from the support mailbox. This is an operator responsibility, not an automated cleanup feature of the app.

See the site's [Privacy Policy](https://tera-play-watch.lovable.app/privacy) for share processing, theme storage, visitor statistics and service providers, and [Terms of Use](https://tera-play-watch.lovable.app/terms) for permitted use and service limitations. Saved changes to those pages require publication before they appear on the public site.
