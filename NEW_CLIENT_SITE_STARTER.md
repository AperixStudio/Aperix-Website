# New client site — starter

Copy this file into the new repo root. Treat Aperix as the reference implementation. Copy the patterns below. Leave the Aperix-only spectacle behind (WebGL hero, Unicorn scenes, Theatre, `/dev` playgrounds, intro cover).

Fill the snapshot, then scaffold. Do not start by cloning this repo.

---

## 1. Snapshot

| Field | Fill in |
|-------|---------|
| **Client** | |
| **Domain** | |
| **Location** | |
| **Primary CTA** | |
| **Locale** | `en-AU` |
| **Stack** | Next.js App Router · TypeScript · Tailwind CSS v4 · Framer Motion |
| **Deploy** | Vercel or Netlify (Node-compatible Next.js) |
| **Domain folder** | `components/<client>/` (Aperix uses `components/agency/`) |

---

## 2. Principles

These are the rules the Aperix site actually follows. Keep them.

1. **Content lives in `lib/`, not in JSX.** Site name, URL, NAP, hours, services, and FAQs are typed modules. Components read them.
2. **One metadata helper.** Every indexable page calls `buildPageMetadata({ title, description, path })`. Root layout sets `metadataBase` from `getSiteUrl()`.
3. **Schema is a graph.** Organization + WebSite in the root layout. Page-specific types (LocalBusiness, Service, FAQ, Offer) injected on the page that owns that content. Visible text and schema must match.
4. **One contact pipeline.** Form → Zod schema → `POST /api/contact` → rate limit → Resend. Shared schema on client and server. No second form path.
5. **SEO ships with the first page.** `robots.ts`, `sitemap.ts`, image sitemap, `llms.txt`, favicon, manifest, OG image, skip link, `#main-content`. Copy `TECHNICAL_SEO_CHECKLIST.md` and tick it per client.
6. **Native scroll.** Do not hijack wheel events. Same-page hashes ease through a link component. Respect `prefers-reduced-motion`.
7. **Tokens in CSS.** Brand colours, type, and surfaces are custom properties in `app/globals.css`. Tailwind uses them. No one-off hex in components once a token exists.
8. **Domain vs shared UI.** Client sections live in `components/<client>/`. Buttons, accordion, and primitives live in `components/ui/`. Motion helpers live in `components/animations/`.
9. **Security headers in `next.config.ts`.** Referrer-Policy, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `poweredByHeader: false`.
10. **CI on every push.** Node 22. `npm ci` → lint → test → build. Tests cover contact schema, env, and rate limit at minimum.
11. **Dev routes stay out of the index.** Anything under `/dev` or a draft comparison route is `noindex` and disallowed in `robots.ts`.
12. **Verify in the browser** before calling a page done. Click the CTA, submit the form, check mobile.

---

## 3. Repository structure

```
<client>/
├── app/
│   ├── layout.tsx              # metadataBase, schema graph, skip link, nav shell
│   ├── page.tsx                # Home. <main id="main-content">
│   ├── globals.css             # Design tokens + Tailwind v4
│   ├── icon.svg
│   ├── apple-icon.tsx
│   ├── manifest.ts
│   ├── opengraph-image.tsx
│   ├── robots.ts               # disallow /dev, point at both sitemaps
│   ├── sitemap.ts
│   ├── image-sitemap.xml/route.ts
│   ├── not-found.tsx
│   ├── error.tsx
│   ├── about/page.tsx
│   ├── services/page.tsx       # or the client's equivalent
│   ├── contact/page.tsx
│   └── api/contact/route.ts
├── components/
│   ├── layout/SkipToContent.tsx
│   ├── <client>/               # Nav, Hero, sections, Footer
│   ├── ui/
│   └── animations/
├── lib/
│   ├── site.ts                 # SITE_NAME, email, socials, getSiteUrl()
│   ├── siteBusiness.ts         # locality, NAP, team, sitemap images
│   ├── services-content.ts     # offers, prices, FAQs
│   ├── contactSchema.ts
│   ├── contactEmail.ts
│   ├── contactEnv.ts
│   ├── contactRateLimit.ts
│   ├── schema/siteSchema.ts
│   ├── seo/pageMetadata.ts
│   └── utils.ts                # cn()
├── docs/
│   ├── SEARCH_CONSOLE_HANDOVER.md
│   └── LIGHTHOUSE_BASELINE.md
├── public/llms.txt
├── TECHNICAL_SEO_CHECKLIST.md
├── .env.example
├── .github/workflows/ci.yml
└── README.md
```

Add routes the client actually needs (`/gallery`, `/book`, `/menu`). Do not add Aperix routes (`/our-work`, `/web-design-for-tradies`, `/forum`) by default.

---

## 4. What to copy from Aperix

| Copy and adapt | Leave behind |
|----------------|--------------|
| `lib/site.ts`, `lib/siteBusiness.ts` | Hero V2–V4, Unicorn JSON, Theatre, Leva |
| `lib/seo/pageMetadata.ts` | `app/dev/**`, `components/experience/**` |
| `lib/schema/siteSchema.ts` | Intro cover, cursor follower, glass clock |
| `lib/contact*.ts`, `app/api/contact/route.ts` | `SmoothScroll.tsx` |
| `components/layout/SkipToContent.tsx` | Three.js, `page-mascot`, puppeteer scripts |
| `app/robots.ts`, `app/sitemap.ts` pattern | Agency palette and Hubot Sans unless the brand wants them |
| `TECHNICAL_SEO_CHECKLIST.md` | |
| `.github/workflows/ci.yml` | |
| `lib/utils.ts` (`cn`) | |
| Security headers in `next.config.ts` | |

Dependencies worth starting with: `next`, `react`, `react-dom`, `framer-motion`, `zod`, `resend`, `clsx`, `tailwind-merge`. Add Three / Theatre / Unicorn only if the brief asks for them.

Scripts: `dev`, `build`, `start`, `lint`, `test` (vitest), `typecheck`.

---

## 5. Environment

```bash
NEXT_PUBLIC_SITE_URL=https://example.com.au

RESEND_API_KEY=
CONTACT_TO_EMAIL=hello@example.com.au
CONTACT_FROM_EMAIL=hello@example.com.au
```

`CONTACT_FROM_EMAIL` must be a verified Resend sender before launch. Add booking, maps, or analytics keys only when that feature is in scope.

---

## 6. Page contract

Every public page:

- exports metadata via `buildPageMetadata`
- has one `<main id="main-content">`
- injects only the schema that page is allowed to claim
- is listed in `sitemap.ts` if it should be indexed
- is reachable from the nav or footer

Home shape, unless the brief says otherwise: hero → proof or work → offer → contact or CTA → FAQ → footer.

---

## 7. Day-one checklist

1. [ ] `npx create-next-app@latest` — TypeScript, App Router, Tailwind, ESLint. Match current Next 16 / React 19 if practical.
2. [ ] Fill the snapshot in section 1.
3. [ ] Copy the files in section 4. Rename `agency` concepts to the client folder.
4. [ ] Write `lib/site.ts` and `lib/siteBusiness.ts` with real NAP before any layout polish.
5. [ ] Tokens in `globals.css`. Nav, footer, hero, one inner page.
6. [ ] Contact form posting to `/api/contact`. Confirm a real email arrives.
7. [ ] `robots.ts` + `sitemap.ts` + `llms.txt`.
8. [ ] Copy `TECHNICAL_SEO_CHECKLIST.md` and set the project row.
9. [ ] CI green: lint, test, typecheck, build.
10. [ ] Deploy, set env vars, submit sitemaps in Search Console.

---

## 8. Intake before building

1. Name, domain, address, phone, email, socials.
2. Primary CTA and the one action the homepage must complete.
3. Services or products, with prices if they are public.
4. Pages in v1, and pages explicitly out of v1.
5. Photography available, or placeholders until a shoot.
6. Who receives enquiries, and which domain sends them.
7. Google Business Profile claimed, if this is a local business.

---

*Derived from the Aperix Studio repo. Update the snapshot when the client signs off.*
