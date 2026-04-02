# VERDEN — Shopify-style storefront

A production-style eCommerce front end for **VERDEN**, a fictional premium Nordic-inspired apparel brand. Built with React, Vite, TypeScript, Tailwind CSS, and Swiper. No real payments or backend—cart, checkout, and discounts are simulated client-side.

## Brand snapshot

| | |
|---|---|
| **Name** | VERDEN |
| **Positioning** | Nordic-inspired layers, outerwear, knits, accessories |
| **Voice** | Minimal, calm, premium |
| **Design system** | ~60% warm canvas (`#edeae4`), ~30% charcoal (`#1c1c1c`), ~10% copper accent (`#b87333`) |
| **Typography** | Cormorant Garamond (headings), Outfit (body) — loaded in `index.html` |

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, S3, etc.).

## Password gate

The store is locked until unlocked:

- **Password:** `Test@123`
- **Storage:** `localStorage` key `verden_store_unlocked`
- Optional email on the gate is stored as `verden_launch_email`

Clear site data or remove that key to see the gate again.

## NPM scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Typecheck + optimized production bundle |
| `npm run preview` | Serve `dist/` locally |
| `npm run download-images` | Fetches hero/collection/product JPGs into `public/images/` (see below) |

## Images

Product, collection, hero, and about images live under **`public/images/`**. Filenames are referenced from `src/data/products.ts`, `src/data/collections.ts`, and the homepage hero slides.

If `public/images/` is missing or incomplete after a fresh clone:

```bash
npm run download-images
```

That runs `scripts/download-images.mjs`, which downloads from the Unsplash CDN (see script header for licensing notes).

## Homepage hero (Swiper)

The hero is implemented in **`src/components/home/HeroSlider.tsx`** using **[Swiper](https://swiperjs.com/)** (`swiper` v12):

- **Autoplay** (~5.5s), **loop**, **pause on hover**
- **Pagination** (bullets) and **navigation** arrows
- **Keyboard** and **touch/drag**
- Autoplay is **disabled** when `prefers-reduced-motion: reduce` is set

Slide copy and image paths are defined in **`src/pages/HomePage.tsx`** (`heroSlides`).

Styling overrides: **`src/components/home/hero-swiper.css`**.

## Project structure (overview)

```
ROOTRUSH/
├── public/
│   ├── images/          # Local JPGs (from download script or committed assets)
│   └── favicon.svg
├── scripts/
│   └── download-images.mjs
├── src/
│   ├── components/    # Layout, auth, product UI, marketing, home (HeroSlider)
│   ├── context/       # StoreContext — cart, discounts, announcement bar
│   ├── data/          # products, collections, discounts, policies, brand
│   ├── pages/         # Route-level screens
│   ├── utils/
│   ├── App.tsx        # Routes + PasswordGate + StoreProvider
│   ├── main.tsx
│   └── index.css      # Tailwind + design tokens
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/shop` | Catalog with filters & sort |
| `/collections` | All collections |
| `/collections/:handle` | Collection detail |
| `/products/:handle` | Product detail |
| `/cart` | Cart |
| `/checkout` | Checkout UI (demo only) |
| `/about`, `/contact`, `/faq` | Content pages |
| `/policies/:slug` | `shipping`, `returns`, `privacy`, `terms` |
| `/track-order` | Mock order lookup |

## Features (high level)

- **Cart** persisted in `localStorage` (`verden_cart`)
- **Discount codes** at checkout: `WELCOME15`, `SAVE10`, `FREESHIP`, `BOGODEAL` (see `src/data/discountCodes.ts`)
- **Announcement bar**, **email capture modal**, **trust badges**
- Simulated **reviews**, **subscriptions**, **bundles**, **product labels**
- **Sticky add-to-cart** on product pages

## Tech stack

- React 19, React Router 7  
- Vite 8, TypeScript 5  
- Tailwind CSS 4 (`@tailwindcss/vite`)  
- Swiper 12 (hero)  
- Context API for global store state  

## License / credits

This repository is a demo storefront. **Unsplash** is used for downloadable marketing imagery in `scripts/download-images.mjs`; follow [Unsplash License](https://unsplash.com/license) for production use. **Swiper** is MIT licensed.

---

*Package name in `package.json` is `rootrush` (workspace folder); the in-app brand is **VERDEN**.*
