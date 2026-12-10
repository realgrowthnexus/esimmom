# Handoff — start building eSIM Mom

**For the next Claude session.** Read `CLAUDE.md` first. Talk to Touseef in Roman Urdu; write everything in the repo in English.

## Goal of this session
A working first version of the site running locally / on a preview URL, with mock eSIM plans, Stripe test checkout, QR delivery and customer account. Then a PR for Touseef to review.

## Steps
1. **Agree the basics with Touseef (one short message, with a recommendation each):**
   - Stack — recommend **Next.js (App Router, TypeScript) on Vercel**, **Supabase** (Postgres + auth for customer accounts and admin), **Stripe** (Checkout, test mode), **Resend** for emails. Static/ISR destination pages for SEO.
   - Colour theme — show 2–3 small palettes as a visual preview; he picks.
2. **Scaffold** the app and record the stack and folder layout in `CLAUDE.md`.
3. **Provider layer:** a `Provider` interface (list countries/plans, get price, create order, get order/QR, webhook handler) with a **mock** implementation first, then **eSIMHub sandbox** (docs.esimhub.link) and **eSIM Access** adapters. Keys only from `.env`; add `.env.example` with variable names.
4. **Pages:** home (search a country), destinations index, destination template (e.g. `/esim/egypt` "eSIM for Egypt from UK": plans, data, validity, network, price, coverage, FAQ, JSON-LD), regional plans, how it works (no app, scan QR), compatibility, FAQ, contact, legal (privacy, terms, refund, cookies + cookie banner).
5. **Checkout:** Stripe Checkout (test) → webhook → create provider order → save order → show QR + install steps → send email.
6. **Customer account:** sign up / log in, orders list, QR codes, order history.
7. **Admin:** orders, customers, provider status.
8. **SEO base:** metadata, sitemap.xml, robots.txt, canonical URLs, internal links; plan the 180+ pages (destinations + guides) as data-driven templates.
9. Update `CLAUDE.md` (Stack, Structure, Conventions, Key decisions, Current status, Next steps, Session log), commit on a branch, push, open a PR.

## Waiting on others
- **Provider API keys** (eSIMHub test key, eSIM Access access code): Touseef gets them from the client's dashboards and puts them in `.env` himself.
- **Price comparison** of the basket (Egypt 5GB 7d, France 10GB 15d, Europe 10GB 30d, Turkey 5GB 7d) once keys exist — report as a table to Touseef.
- **Domain** purchase and **colour theme** choice.

## Done when
- Site runs with mock plans end to end (choose plan → Stripe test payment → QR shown + emailed → visible in account and admin).
- PR open, `CLAUDE.md` updated.
