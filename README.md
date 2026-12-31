# FitVeyra Website (`fitveyra-web`)

Production-ready promotional website for the **FitVeyra** Android fitness app — built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, and **Web3Forms** (`https://api.web3forms.com/submit`) for free customer feedback delivery, deployed on **Cloudflare Pages**.

## Features

- **Cinematic Hero & Motion System** — staggered letter-by-letter typography, spring-based smartphone entrance, floating fitness stats, ambient orange lighting, horizontal marquee strip (`TRAIN • MOVE • EAT WELL • CONNECT • IMPROVE`), reduced-motion support, and hidden-tab animation pausing.
- **Product Experience Showcase** — interactive smartphone switcher displaying real FitVeyra APK screenshots (`Home`, `Workout`, `Coach`, `Scan`, `Community`, `Progress`).
- **Six Core Capability Presentations** — distinct editorial layouts for Personalized Workouts, Fitness Coach, Smart Nutrition Tracking, On-Device Camera Movement Tracking, Community & LiveKit Studio, and Activity & Progress Analytics.
- **Interactive 5-Screen Demo** — frontend-only simulation (`Home`, `Workout` with schematic stick-figure keyframes + Start/Pause/Resume/Complete timer, `Coach` sample chat, `Community` expandable groups & leaderboard, `Progress` activity chart).
- **Real Android APK Download & Dynamic QR Code** — links to `https://github.com/aman1011019/fitveyra/raw/refs/heads/apk/FitVeyra.apk` (`v1.0.0`) with an unavailable fallback if `VITE_FITVEYRA_APK_URL` is cleared.
- **Customer Feedback via Web3Forms** — sends validated feedback (`Name`, `Email`, `Category`, `Application Section`, `Device Model`, `Android Version`, `App Version`, `Performance Rating`, `Severity`, `Description`, timestamp, and `botcheck` honeypot) via [feedbackService.ts](src/lib/feedbackService.ts).
- **Light & Dark Modes** — `#1E1E1E` / `#262626` / `#F6F6F6` / `#FF5911` with `localStorage` persistence and FOUC prevention.

## Environment Variables

Configure these in `.env` (for local development) or under **Cloudflare Pages → Settings → Environment variables**:

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_WEB3FORMS_ACCESS_KEY` | Yes (for feedback email) | Public Web3Forms access key from https://web3forms.com/ |
| `VITE_FITVEYRA_APK_URL` | Optional | Direct APK download URL (defaults to `https://github.com/aman1011019/fitveyra/raw/refs/heads/apk/FitVeyra.apk`) |
| `VITE_FITVEYRA_APP_VERSION` | Optional | Displayed version (defaults to `1.0.0`) |
| `VITE_FITVEYRA_SUPPORT_EMAIL` | Optional | Public support email displayed in the Footer |
| `VITE_FITVEYRA_SITE_URL` | Optional | Canonical site URL reference (`https://fitveyra-web.pages.dev`) |

> Never commit real `.env` files to Git.

## Commands

```powershell
# Install dependencies
npm install

# Type-check & build production bundle (dist/)
npm run build

# Local dev server
npm run dev

# Deploy to Cloudflare Pages
npm run pages:deploy
```

## Cloudflare Pages Configuration

- **Framework preset**: `Vite`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **SPA routing & headers**: `public/_redirects` and `public/_headers`
