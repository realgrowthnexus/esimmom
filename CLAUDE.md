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
- Colour theme: **not decided** (Touseef asked the client; no answer). Propose one and let Touseef choose.
- References the client likes: maya.net, airalo.com, nomadesim.com, esimo.io, intlroam.com (clean destination pages showing data, validity, network, price).
- Client taste: simple and obvious, big clear prices, trust signals (Trustpilot, secure payment badges), phone/WhatsApp contact, professional (no "AI-generic" look).

## Stack & tools
TBD by the first build session (recommendation in `HANDOFF.md`). Record the final choice here.

## Structure
TBD. Record key folders and files here as they are created.
- `docs/esim-providers.md` — provider comparison (2026-12-10).

## Conventions
TBD (naming, code style). Currency GBP by default (UK audience); show prices clearly incl. any fees.

## Key decisions
- 2026-12-10: separate standalone site, brand "eSIM Mom" (client's idea: people search "esim").
- 2026-12-10: online payment on this site (unlike the client's enquiry-only holiday site).
- 2026-12-10: customer account must show purchases, QR codes, order history.
- 2026-12-11: build in this repo (`realgrowthnexus/esimmom`).

## Current status
Repo created; brain + handoff added. No code yet.

## Next steps
1. Follow `HANDOFF.md`.

## Gotchas
- This repo is public: no secrets, no client personal data.

## Session log
- 2026-12-11: brain and handoff created from the client WhatsApp history and research.
