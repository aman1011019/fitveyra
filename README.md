# FitVeyra Website (`fitveyra-web`)

Production-ready promotional website for the **FitVeyra** Android fitness app — built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, and a Cloudflare Pages Function delivering feedback via **Resend**.

## Features

- **Latest FitVeyra Home Hero** — realistic smartphone mockup mirroring the v1.1.0 Android Home screen (`TODAY'S FOCUS`, athlete orb, 4 metric rings, `This Week` calendar, Coach & Community shortcuts, bottom nav).
- **Editorial Feature Showcase** — all 8 implemented FitVeyra features with real app screenshots (`workout`, `scan`, `pose`, `community`, `analytics`) and authentic product UI previews (`Coach`, `LiveKit Workout Studio`, `Activity Tracking`).
- **Interactive 5-Screen Demo** — frontend-only smartphone preview (`Home`, `Workout` with real stick-figure motion keyframes + Start/Pause/Resume/Complete timer, `Coach` simulated chat, `Community` expandable groups & leaderboard, `Progress` animated weekly chart).
- **APK Download & Dynamic QR Code** — powered by `VITE_FITVEYRA_APK_URL` and `VITE_FITVEYRA_APP_VERSION`. Shows `"Coming soon"` when no APK URL is configured (never invents a URL).
- **Direct Email Feedback Form** — posts to `/api/feedback` (Cloudflare Pages Function → Resend Email API) with validation, honeypot spam trap, rate limiting, HTML escaping, optional screenshot attachment (PNG/JPEG/WebP up to 4 MB), branded HTML email + plain-text fallback, and Reply-To support.
- **Light & Dark Themes** — `#1E1E1E` dark / `#F6F6F6` light / `#FF5911` accent with system default detection, manual toggle, `localStorage` persistence, and FOUC prevention.

## Environment Variables

### Frontend (Cloudflare Pages Build / `.env`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_FITVEYRA_APK_URL` | Optional | Real HTTPS download URL for the Android APK (defaults to the `apk` branch release). |
| `VITE_FITVEYRA_APP_VERSION` | Optional | Displayed app version (defaults to `1.0.0`). |
| `VITE_FITVEYRA_SUPPORT_EMAIL` | Optional | Public support email displayed in the Footer. |
| `VITE_FITVEYRA_SITE_URL` | Optional | Canonical site URL reference. |

### Server-side Secrets (Cloudflare Pages Secrets / `.dev.vars`)

Never expose these with a `VITE_` prefix or commit them to Git.

| Secret | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes (for email) | Resend API key (`re_...`). |
| `FITVEYRA_SUPPORT_EMAIL` | Yes (for email) | Inbox receiving FitVeyra feedback reports. |
| `FITVEYRA_FROM_EMAIL` | Yes (for email) | Verified sender address on your Resend domain (e.g. `feedback@yourdomain.com`). |

## Local Commands

```powershell
# Install dependencies
npm install

# Type-check frontend & Cloudflare Pages Function
npm run typecheck
npx tsc -p tsconfig.functions.json --noEmit

# Development server
npm run dev

# Production build (output: dist/)
npm run build

# Local Cloudflare Pages preview with Functions (reads .dev.vars)
npm run pages:dev
```

## Cloudflare Pages Deployment

- **Framework preset**: `Vite`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Functions directory**: `functions` (auto-detected by Cloudflare Pages)
- **Production & Preview separation**: configure distinct `VITE_*` variables and `RESEND_API_KEY` / `FITVEYRA_SUPPORT_EMAIL` / `FITVEYRA_FROM_EMAIL` secrets separately under Cloudflare Pages → **Settings → Variables and Secrets** for Production and Preview environments.

CLI deploy (after logging in with `npx wrangler login`):

```powershell
npx wrangler pages project create fitveyra-web --production-branch main
npm run pages:deploy
npx wrangler pages secret put RESEND_API_KEY --project-name fitveyra-web
npx wrangler pages secret put FITVEYRA_SUPPORT_EMAIL --project-name fitveyra-web
npx wrangler pages secret put FITVEYRA_FROM_EMAIL --project-name fitveyra-web
```
