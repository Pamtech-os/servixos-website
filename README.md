# Servix OS Website

Next.js 16 + TypeScript marketing site for Servix OS.

## Tech Stack
- Next.js (App Router)
- React 19
- Tailwind CSS v4
- Framer Motion

## Run Locally
```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build
```bash
npm run build
npm run start
```

## SEO
This project includes:
- metadata + Open Graph + Twitter tags in `src/app/layout.tsx`
- JSON-LD structured data in `src/app/page.tsx`
- dynamic `robots.txt` via `src/app/robots.ts`
- dynamic sitemap via `src/app/sitemap.ts`

## Languages
The site is available in English (default), French, Spanish, Portuguese, German,
Simplified Chinese, Arabic (right-to-left), Yoruba, Hausa, and Igbo. Visitors pick a
language from the globe menu in the navbar; the choice is stored in a `locale` cookie
and the page is rendered on the server in that language.

- All visitor-facing text lives in `src/i18n/dictionaries/`. `en.ts` is the source;
  every other file must match its shape, which `npm run typecheck` enforces.
- Keep `{placeholders}` and `<tags>` intact when translating: they become links,
  bold text, or values such as the contact email.
- To add a language, add it to `src/i18n/config.ts`, create its dictionary, and
  register it in `src/i18n/dictionaries/index.ts`.
