# AURA Creative Studio

A premium creative agency website built with [Nuxt 4](https://nuxt.com), featuring Swiss editorial design, high-contrast layouts, smooth motion, and full English/Persian internationalization with SEO-optimized, locale-prefixed routing.

## Stack

- **Nuxt 4** (Vue 3, SSR/SSG)
- **@nuxtjs/i18n** — English (default) and Persian (`/fa`) locales, RTL support, per-locale SEO metadata & hreflang tags
- **Tailwind CSS v4**
- **@nuxt/image** for optimized images

## Run Locally

**Prerequisites:** Node.js 20+

1. Install dependencies:
   `npm install`
2. Run the dev server:
   `npm run dev`
3. Build for production:
   `npm run build`
4. Preview the production build:
   `npm run preview`

## Internationalization

- Default locale (English) is served at `/`.
- Persian is served at `/fa` with `dir="rtl"` and localized routes (e.g. `/fa/works`).
- All UI copy lives in `i18n/locales/en.json` and `i18n/locales/fa.json`.
- Localized content data (services, projects, team, timeline) lives in `app/data/en.ts` and `app/data/fa.ts`.
