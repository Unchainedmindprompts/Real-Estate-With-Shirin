# Real Estate With Shirin — Ownership & Technical Handoff

Canonical domain: **https://www.realestatewithshirin.com**  
Practice: **Real Estate With Shirin** — **Shirin Abplanalp**, Licensed Idaho REALTOR® (`#1371861`), SRES®  
Brokerage: **Berkshire Hathaway HomeServices Jacklin Real Estate** (`1927 W. Riverstone Drive, Coeur d'Alene, ID 83814`)

---

## 1. Account & Infrastructure Ownership

- **Framework & Runtime:** Next.js `16.2` (App Router + Turbopack), React `19`, TypeScript `5`, Tailwind CSS `v4` (`3` runtime dependencies: `next`, `react`, `react-dom`).
- **Source Repository:** GitHub (`Unchainedmindprompts/Real-Estate-With-Shirin`, production branch: `Main`).
- **Hosting & CDN:** Vercel — pushing to `Main` builds, runs `postbuild` JSON-LD graph audits automatically, and deploys to `https://www.realestatewithshirin.com`.
- **Inquiry Delivery Environment Variables (Vercel Project Settings):**
  - `CONTACT_FORM_ENABLED`: `"true"` to accept online inquiries on `/contact` and `/sellers`.
  - `RESEND_API_KEY`: Resend API key used by `lib/contact-delivery.ts` via native `fetch` (zero SDK dependency).
  - `CONTACT_FROM_EMAIL`: Verified sender address in Resend; replies route directly to `EMAIL` (`dreamlifeinidaho@gmail.com`).

---

## 2. Single Source of Truth (`lib/business.ts`)

Whenever a phone number, email address, license number, office address, or career credential changes, update **`lib/business.ts`** once. It feeds:
- Global UI components (`components/Footer.tsx`, `components/home/FieldGuide.tsx`, `components/editorial/EditorialContactForm.tsx`, `components/editorial/SellersStrategyClient.tsx`, `app/privacy/page.tsx`, `app/not-found.tsx`).
- Unified Schema.org JSON-LD `@graph` definitions (`lib/schema-ids.ts`).
- Markdown content negotiation mirrors (`lib/markdown.ts`).
- Transactional inquiry delivery (`lib/contact-delivery.ts`).

If public business facts change, also ensure `public/agent.json`, `public/llms.txt`, and `public/llms-full.txt` match `lib/business.ts` (`npm run audit:graph` verifies alignment on every build).

---

## 3. Search & AI Agent Architecture

1. **Consolidated Per-Route JSON-LD `@graph` (`lib/schema-ids.ts`):**
   - `app/layout.tsx` emits **zero** `<script type="application/ld+json">` tags.
   - Every indexable `page.tsx` emits **one** `<script type="application/ld+json">` built with `serializeJsonLd(jsonLdGraph([...]))`, escaping `<` as `\u003c`.
   - Three distinct real-world entities are never collapsed:
     - `#business` (`['RealEstateAgent', 'Organization']`: Real Estate With Shirin, placed before `#jacklin-real-estate` in `@graph`, `512×512` `/logo.png`, `PostalAddress`, `ContactPoint`, `areaServed`).
     - `#agent` (`Person`: Shirin Abplanalp, Idaho License `#1371861`, `SRES®`, `worksFor: #jacklin-real-estate`).
     - `#jacklin-real-estate` (`Organization`: locally controlled node pointing `url` to `https://www.jacklinrealestate.com/`, linked to `#bhhs-brand`).
2. **Markdown Content Negotiation (`proxy.ts` + `lib/markdown.ts`):**
   - Next.js 16 `proxy.ts` serves clean YAML-frontmatter Markdown (`Content-Type: text/markdown; charset=utf-8`, `Vary: Accept`) whenever an AI agent sends `Accept: text/markdown` (per RFC 9110 quality weights) or requests any `.md` URL mirror (e.g. `/buyers.md`, `/areas/post-falls-idaho/new-construction.md`).
   - HTML responses include `Accept` in `Vary` and advertise `<https://www.realestatewithshirin.com/llms.txt>; rel="llms-txt"` and `<https://www.realestatewithshirin.com/.well-known/agent.json>; rel="service-desc"` in the HTTP `Link` header.
   - Unknown paths requested with `Accept: text/markdown` return an agent-friendly HTTP `404` Markdown directory linking to `/llms.txt`, `/llms-full.txt`, and `/sitemap.xml`.
3. **Machine Discovery Files & Rewrites:**
   - `/llms.txt` & `/llms-full.txt` (`public/llms.txt`, `public/llms-full.txt`) include explicit `## When to use Real Estate With Shirin (Agent instructions)` and `### When NOT to use` guidance.
   - `/.well-known/agent.json` and `/agents.json` rewrite cleanly to `/agent.json` via `next.config.ts`.

---

## 4. Photography & Media Rule

- **Never downscale active photography masters in `public/images/`** (such as 4K editorial hero WebPs or community Nikon Z8 masters). Next.js `<Image>` handles responsive sizing at request time where enabled, and full-bleed hero banners rely on crisp master resolution.

---

## 5. Verification Commands

Run before committing or deploying:

```bash
npm run sync:markdown # Regenerate full-fidelity article Markdown tables & inline links after article edits
npm test              # Node native tests: schema, 84-route markdown negotiation, inquiry validation
npm run check         # tsc --noEmit + eslint + validate:source
npm run build         # Next.js production build + postbuild audit:schema, audit:graph & audit:kodecite
npm run verify:build  # Route-to-sitemap & rendered internal-link/#anchor audits
```
