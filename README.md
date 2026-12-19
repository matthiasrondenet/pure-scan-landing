# pure-scan-landing

[![Deploy to GitHub Pages](https://github.com/matthiasrondenet/pure-scan-landing/actions/workflows/deploy.yml/badge.svg)](https://github.com/matthiasrondenet/pure-scan-landing/actions/workflows/deploy.yml)

Site for Pure Scan, a private document scanner for Android: a landing page and the privacy policy.

- Landing: https://pure-scan.yasd.io/
- Privacy policy: https://pure-scan.yasd.io/privacy/

Built with React 19, TypeScript and Vite 8. No CSS framework, no third-party requests.

## Development

```bash
npm install
npm run dev
```

## Commands

| Command            | Description                         |
| ------------------ | ----------------------------------- |
| `npm run dev`      | Start dev server                    |
| `npm run build`    | Type-check and build for production |
| `npm run preview`  | Preview the production build        |
| `npm run lint`     | Run ESLint                          |
| `npm run lint:fix` | Run ESLint with auto-fix            |

The site is three static pages (`index.html`, `privacy/index.html`, `404.html`), each mounting the same React entry. The build then pre-renders them in English, so they read without JavaScript; `public/lang.js` hides the English markup from French readers until it has been swapped. The deploy workflow builds with `VITE_BASE=/`, since the site is served from the custom domain pure-scan.yasd.io.

## Privacy wording

The privacy page text (EN and FR) lives in `src/copy/privacy.ts`, shown depending on the visitor language (browser language, switchable with the FR/EN toggle and remembered in localStorage). Copy for the other pages lives in `src/i18n.tsx`. Its source of truth is `docs/play-store/privacy-policy.md` in the private pure-scan repo: update it there first, then carry the change over here by hand.

## Images

The screenshots, the hero receipt, the social card and the QR code in `public/assets` are generated from `../pure-scan/docs/play-store` by `python scripts/make_assets.py` (see the script header for its requirements).

The Google Play badges are the official ones from https://play.google.com/intl/en_us/badges, with their transparent margin trimmed.

## Fonts

Inter (400, 600), Latin subset in WOFF2, SIL Open Font License 1.1. See `src/fonts/OFL.txt`.
