# eSIM Mom — Project Brain

Read this fully before any work, then read `HANDOFF.md` for the current task.
Keep it current: record decisions, conventions, file locations and gotchas the moment they happen.

## How to work here
- Owner: Touseef Zahid (Growth Nexus). Talk to him in **Roman Urdu** (Urdu in English letters), short and visual (tables, screenshots, previews). Keep technical terms in English.
- Everything written into this repo (code, comments, docs, commits, PRs) is **English**.
- The client is a Growth Nexus client (UK travel company). Never contact the client; Touseef does that.
- **This repo is public.** Never commit secrets, client logins, payment details or personal data. Keys go in `.env` (gitignored); document names in `.env.example`.
- Ask Touseef before anything irreversible, deploying to production, buying anything (domain, top-ups) or going live with payments.
- When a decision is Touseef's, ask one clear question with options and a recommendation.

## What this project is
**eSIM Mom** is a standalone travel-eSIM store for UK travellers. A customer picks a country and a data plan, pays online, and instantly receives an eSIM QR code on screen and by email. No app needed. The site must rank on Google and be readable by AI assistants (ChatGPT etc.) for long-tail searches such as "eSIM for Egypt from UK" or "eSIM for Paris".

Later phases (not now): sell hotels and holiday packages on the same site; show eSIM offers inside the client's other travel sites (flight-search banners like "Buy eSIM for Dubai").

## Scope agreed with the client (2026-12-10)
1. Home page, destination listing, **one SEO page per destination** (plans with data, validity, network, price; coverage; FAQ; schema.org), regional plans (e.g. Europe).
2. **~180+ SEO pages** in total: destination pages + travel guides ("Does my UK phone work in Egypt?", "Best eSIM for a Paris trip").
3. How it works (no app, QR code), phone compatibility checker / list, FAQ, contact, legal pages (privacy, terms, refund, cookies; UK GDPR).
4. **Checkout with online payment** (Stripe first; PayPal optional). Test mode until Touseef approves live.
5. Automatic order: after payment the site buys the eSIM from the provider API and shows the **QR code + install steps** on screen and by email.
6. **Customer account**: purchases, QR codes, order history (client asked for this explicitly).
7. **Admin**: orders, customers, provider balance/status.
8. Technical SEO: fast, mobile-first, meta, sitemap, robots, structured data, internal linking. Promise to client: good long-tail rankings over time, **no No.1 guarantee** (Airalo dominates generic "eSIM").

## Providers
- Client has accounts on **eSIM Access** (esimaccess.com, run by Redtea Mobile; REST API + webhooks; $50 minimum top-up; prices visible after login) and **eSIMHub** (esimhub.link, run by IntlRoam LLC; REST API, Bearer key, test keys, HMAC-signed webhooks, free sandbox, docs at docs.esimhub.link; no minimum on Starter).
- Build a **provider interface** so both can plug in; start with mock data / eSIMHub sandbox.
- Open question from the client: **which provider is cheaper with good coverage?** Compare the same basket on both: Egypt 5GB 7 days, France 10GB 15 days, Europe regional 10GB 30 days, Turkey 5GB 7 days. Touseef needs the API keys from the client's dashboards (he will add them to `.env`, never in chat or code).
- Full research: `docs/esim-providers.md`.

## Brand and design
- Name: **eSIM Mom**. Domain not bought yet (`esimmom.com` / `esimmom.co.uk` were free on 2026-12-10; buy only with Touseef's OK).
- Colour theme: **C · Plum + Mint** (Touseef chose 2026-12-11): plum `#3F2A78` primary, mint `#18B89A` accent (dark text on mint for contrast), canvas `#F8F6FC`. Tokens live only in `src/app/globals.css` (`@theme`).
- References the client likes: maya.net, airalo.com, nomadesim.com, esimo.io, intlroam.com (clean destination pages showing data, validity, network, price).
- Client taste: simple and obvious, big clear prices, trust signals (Trustpilot, secure payment badges), phone/WhatsApp contact, professional (no "AI-generic" look).

## Stack & tools
- **Next.js 16** (App Router, TypeScript, Turbopack, **Cache Components on**), Tailwind CSS v4.
- Hosting: **Hostinger** Node.js (Touseef chose 2026-12-11; Vercel team is blocked for fair-use limits). Preview: https://immense-silver-bear-93.hostingersite.com (temporary free subdomain, account `u929865434`, `SITE_NOINDEX=1`).
- **Supabase** Postgres for production data (service-role key, server only). Local dev falls back to a JSON file in `.data/`.
- Own auth: email + password (scrypt) with an HMAC-signed session cookie (`esm_session`). Not Supabase Auth (keeps one code path for local + prod).
- **Stripe Checkout** (test mode) + webhook. Without `STRIPE_SECRET_KEY` a mock payment page is used.
- **Resend** for email. Without `RESEND_API_KEY` emails are written to `.data/outbox/`.
- `qrcode` for QR images, `flag-icons` SVGs copied to `public/flags/`.
- Commands: `npm run dev`, `npm run build`, `npm run lint` (eslint). E2E was checked with a Playwright script (not committed yet).

## Structure
- `docs/esim-providers.md` — provider comparison (2026-12-10).
- `src/lib/catalog/destinations.ts` — **all countries + regions** (slug, ISO, networks, price level). Add a destination here and its page, guide, sitemap entry and mock plans appear.
- `src/lib/catalog/photos.ts` — Unsplash stock photos per destination + section photos (hotlinked from images.unsplash.com, credited with `PhotoCredit`). Used sparingly: one photo on the home page ("What is an eSIM?") and one contained photo per destination page (desktop only, skipped when none).
- `src/lib/catalog/editorial.ts` — hand-written copy for the top 20 destinations (lead, practical tips, extra FAQs; no prices or speed claims). Shown on `/esim/[slug]` ("what to know") and in the "Best eSIM for X" guide, which is generated for popular countries plus every country with editorial copy.
- `src/lib/catalog/content.ts` — template copy: destination intro/FAQ, guides (general + "best eSIM for X" + "Does my UK phone work in X").
- `src/lib/providers/` — `types.ts` (`EsimProvider` interface), `mock.ts`, `esimaccess.ts` (unverified), `esimhub.ts` (stub), `index.ts` (registry; `ESIM_PROVIDER` picks the catalogue).
- `src/lib/pricing.ts` — wholesale USD → retail GBP (`PRICING_*` env), `getRetailPlans` cached 1h with `"use cache"`.
- `src/lib/orders.ts` — checkout start, `markPaidAndFulfil` (idempotent), email.
- `src/lib/db/` — `Store` interface, `local.ts` (JSON), `supabase.ts` (service-role key), `edge.ts` (via the `store` Edge Function); schema in `supabase/migrations/`, function source in `supabase/functions/store/` (Deno; excluded from tsconfig/eslint; redeploy it with the Supabase MCP `deploy_edge_function` after edits).
- `src/lib/auth/` — password hashing, session cookie, `isAdmin` (`ADMIN_EMAILS`).
- `src/app/` — routes: `/`, `/esim`, `/esim/[slug]`, `/guides`, `/guides/[slug]`, info + legal pages, `/checkout/[planId]`, `/checkout/mock/[orderId]`, `/checkout/success`, `/order/[id]?t=`, `/account` (+login/signup), `/admin`, `/api/stripe/webhook`, `sitemap.ts`, `robots.ts`.
- `src/components/Photo.tsx` (client: fade-in + shimmer until loaded), `DestinationCard.tsx` (flag row: round flag, name, from-price), `DestinationTabs.tsx` (client tabs; all panels stay in the HTML for SEO), `PlanPicker.tsx` (client: select a plan, one Buy button), `PhoneMock.tsx` (illustrated phone screens for the steps), `Icon.tsx` (stroke icons), `HeroBackdrop.tsx`, `DestinationMarquee.tsx`, `PromoCarousel.tsx` (client), `SupportBubble.tsx`, `Skeletons.tsx` (loading placeholders, also used by `loading.tsx` files).
- `src/proxy.ts` — returns a real 404 for unknown `/esim/*` and `/guides/*` slugs.
- `.env.example` — every env variable, all optional for local dev.

## Conventions
- Currency GBP by default (UK audience); prices incl. VAT, rounded to .49/.99. Money stored as integer pence (GBP) / cents (USD).
- Plan ids are `${provider}:${providerCode}` (e.g. `mock:EG-EGYPT-5GB-7D`); URL-encode them in links.
- Pages that read cookies/params at request time wrap that part in `<Suspense>` (Cache Components rule).
- Next.js 16 differs from older versions: read `node_modules/next/dist/docs/` before using an API (see `AGENTS.md`).
- Tailwind v4: shared classes (`btn-primary`, `card`, `input`, `prose-page`…) are `@utility` blocks in `globals.css`, not `@layer components`.
- Design (2026-12-11, Touseef picked yesim.app as the reference, and asked for it to feel "alive"): `hero-shell` header (inset, rounded bottom) with `HeroBackdrop`: solid plum, dotted world map (`public/world-dots.svg`, generated once with the MIT `dotted-map` package) and, on the home page only (`routes`), mint flight routes drawn from London with moving planes, masked away from the headline. No gradient washes (Touseef: "use something else branded"). Centred search; home adds a moving `DestinationMarquee` strip, an auto-advancing `PromoCarousel` (swipeable, pauses on hover/focus; solid plum / mint / lilac slides with a faint SIM-card outline), looping phone-screen details, hover lifts, panel `reveal`s and a `SupportBubble` (WhatsApp when `NEXT_PUBLIC_WHATSAPP_NUMBER` is set, else /contact). No fake ratings: add a Trustpilot widget only once real reviews exist. Then content in large white `panel`s on the grey canvas, light grey `soft-tile` rows/boxes inside. Destination pages: title and facts left, sticky `PlanPicker` right (on mobile the picker comes straight after the title). Photos only where they explain something; flags carry the destination lists. Display font Bricolage Grotesque, body Instrument Sans (`layout.tsx`). One orchestrated hero load (`hero-in`); every animation respects `prefers-reduced-motion`.
- UI copy: British English, verb-first buttons, errors say how to fix.

## Key decisions
- 2026-12-10: separate standalone site, brand "eSIM Mom" (client's idea: people search "esim").
- 2026-12-10: online payment on this site (unlike the client's enquiry-only holiday site).
- 2026-12-10: customer account must show purchases, QR codes, order history.
- 2026-12-11: build in this repo (`realgrowthnexus/esimmom`).
- 2026-12-11: stack Next.js + Supabase + Stripe + Resend on Vercel (Touseef approved).
- 2026-12-11: colour theme C · Plum + Mint (Touseef chose).
- 2026-12-11: own email/password auth instead of Supabase Auth; guest checkout allowed, orders linked to accounts by email.
- 2026-12-11: every integration has a no-key fallback (mock provider, mock payment, JSON DB, email outbox) so the full flow runs locally.

## Current status
v1 merged to `main` (PR #1). Preview live on Hostinger (see Stack) with mock provider, mock payments and Supabase (via the `store` Edge Function, since 2026-12-11). Runs end to end with mock data:
search → destination page → plan → checkout → test payment → QR on screen + email (outbox) → My eSIMs → admin.
~160 indexable pages (68 destination pages, ~80 guides, static pages). No real provider, Stripe or Resend keys yet. Supabase: project `esimmom` (London, eu-west-2, free plan) created 2026-12-11 in the org Touseef connected; `supabase/migrations/20261211000000_init.sql` applied (RLS on, no policies: server-only access by design, the advisor's "RLS enabled, no policy" notice is expected). Claude cannot read the service-role key, so the preview talks to Supabase through the Edge Function `store` (`supabase/functions/store`, `src/lib/db/edge.ts`): Hostinger has `SUPABASE_URL` + `SUPABASE_STORE_SECRET`, and the secret's SHA-256 is in `app_config.store_secret_sha256` (migration `20261211010000_app_config.sql`). If `SUPABASE_SERVICE_ROLE_KEY` is set instead, the app uses Supabase directly (`src/lib/db/supabase.ts`).

## Next steps
1. Follow `HANDOFF.md`.

## Gotchas
- This repo is public: no secrets, no client personal data.
- Provider docs (docs.esimhub.link, docs.esimaccess.com) are JavaScript-rendered; automated fetch returns an empty page. Read them in a browser or ask Touseef to paste/export them.
- `src/lib/providers/esimaccess.ts` endpoints/headers/units are **unverified** (written from general knowledge). Verify before first real order.
- Cache Components: a `notFound()` inside a streamed page still returns HTTP 200; that's why `src/proxy.ts` checks slugs first.
- `next dev` re-adds an agent block to `AGENTS.md`; keep it committed.
- Legal pages are **draft templates** (marked on the page) with `[Company legal name]` placeholders: need client details + legal review.
- Mock catalogue prices/networks are illustrative only, never real offers.
- Hostinger deploy: its Git installation cannot see `realgrowthnexus` repos, so deploy by uploading `git archive --format=zip HEAD` to public_html (`hosting_files_generate-upload-url` + TUS curl), then `hosting_nodejs_start-build` (source `archive`, app_type `next`, node 22, npm). Or grant the Hostinger GitHub app access to the org in hPanel and use `hosting_deploy`.
- Hostinger's build sandbox blocks loopback TCP: `experimental.turbopackPluginRuntimeStrategy: "workerThreads"` in `next.config.ts` is required.
- Hostinger env vars are a **full replace** (`hosting_nodejs_replace-environment-variables`); always send every variable. `NEXT_PUBLIC_*` and `SITE_NOINDEX` need a rebuild.
- On Hostinger the local JSON store works, but each deploy runs from a new version folder, so preview test orders/accounts in `.data/` are likely lost on redeploy. Fine for preview only; use Supabase before real orders.

## Session log
- 2026-12-13: editorial copy for the top 20 destinations (14 popular + Croatia, Cyprus, Malta, Maldives, Indonesia, Mexico); 6 new "Best eSIM for X" guides (182 pages).
- 2026-12-11: Supabase project created and schema applied; preview switched from the JSON file to Supabase via the `store` Edge Function.
- 2026-12-11: branded hero: gradients replaced by solid plum + dotted world map + London flight routes; solid promo slides with SIM motif.
- 2026-12-11: made the site feel alive (yesim.app): living hero backdrop, destinations marquee, promo carousel, animated phone screens, hover lifts, support bubble.
- 2026-12-11: layout rework after Touseef's feedback (too many images): yesim.app-style panels, tabs, flag rows, feature grid, phone-screen steps, plan picker; photos cut to two per page at most.
- 2026-12-11: UI upgrade: Unsplash photography, new type, photo tiles, boarding-pass hero, scroll reveal, view transitions, skeletons.
- 2026-12-11: brain and handoff created from the client WhatsApp history and research.
- 2026-12-11: stack + theme agreed; first full build (catalogue, provider layer, checkout, QR delivery, account, admin, SEO pages); E2E verified with Playwright; PR opened.
- 2026-12-11: v1 merged; Vercel blocked (402), deployed preview to Hostinger via archive upload; added SITE_NOINDEX for previews.
