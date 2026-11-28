# AGENTS.md — Real Estate With Shirin Engineering Rules

This repository runs on **Next.js 16.2 (App Router)**, **React 19**, **TypeScript 5**, and **Tailwind CSS v4** (`https://www.realestatewithshirin.com`). Reference Next.js 16 docs in `node_modules/next/dist/docs/` before changing framework conventions.

## Mandatory Invariants

1. **Next.js 16 `proxy.ts` Convention:** Request-level content negotiation and headers live in root `proxy.ts` (exporting `proxy`), not deprecated `middleware.ts`.
2. **Single Source of Truth (`lib/business.ts`):** Import agent name, license (`#1371861`), phone, email, BHHS Jacklin Real Estate details, and service areas from `lib/business.ts` (re-exported by `lib/schema-ids.ts`). Never hardcode conflicting contact strings.
3. **Single JSON-LD `@graph` Per Route:**
   - Keep **0** `<script type="application/ld+json">` tags in `app/layout.tsx`.
   - Emit **1** consolidated `@graph` per route via `serializeJsonLd(jsonLdGraph([...]))` from `@/lib/schema-ids`.
   - Maintain strict 3-entity separation (`#business` `RealEstateAgent`, `#agent` `Person`, `#jacklin-real-estate` `Organization` + `#bhhs-brand` `Brand`) and 1:1 visible DOM parity.
4. **Markdown Content Negotiation Parity:** Whenever you add or rename an `app/**/page.tsx` route or article, ensure `lib/markdown.ts` (and `lib/articles-markdown-data.ts` / `public/llms.txt` / `app/sitemap.ts`) covers the route so `npm test` and `npm run verify` pass.
5. **High-Resolution Photography:** Never downscale active photography masters under `public/images/`.
6. **Runtime Dependency Cap:** Keep `dependencies` in `package.json` `<= 5` (currently `3`: `next`, `react`, `react-dom`).
7. **Pre-Commit Verification:** Run `npm test && npm run verify` (`0` errors, `0` warnings) before pushing to `Main`.
