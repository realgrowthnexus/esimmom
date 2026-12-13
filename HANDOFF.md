# Handoff — next session

**For the next Claude session.** Read `CLAUDE.md` first. Talk to Touseef in Roman Urdu; write everything in the repo in English.

## Where we are (2026-12-13)
v1 plus three UI passes are merged (PRs #1, #3, #4). The preview on Hostinger runs end to end with mock provider and mock payments, and stores data in Supabase via the `store` Edge Function (PR #5, see `CLAUDE.md` > Current status).

## Next steps (in order; ask Touseef before anything irreversible)
1. ~~Supabase~~ done 2026-12-11. Test rows (`@example.com`) are still in `orders`/`customers`; delete them when Touseef confirms.
2. **Hosting:** preview is live on Hostinger (see `CLAUDE.md` > Stack and Gotchas for how to redeploy). Still to set: `ADMIN_EMAILS`, Stripe test keys, Resend key, `NEXT_PUBLIC_WHATSAPP_NUMBER`. Env is a full replace: current keys are `NEXT_PUBLIC_SITE_URL`, `SESSION_SECRET`, `ESIM_PROVIDER`, `SITE_NOINDEX`, `SUPABASE_URL`, `SUPABASE_STORE_SECRET` (values are not in the repo; a new `SESSION_SECRET` only logs preview users out, but a new `SUPABASE_STORE_SECRET` also needs its SHA-256 updated in `app_config`).
4. **Stripe test mode:** create webhook endpoint `<site>/api/stripe/webhook` for `checkout.session.completed` (+ `async_payment_succeeded`); test a payment with card 4242 4242 4242 4242.
5. **Resend:** verify the sending domain once the domain is bought (domain purchase needs Touseef's OK).
6. **Providers:** when keys are in `.env`:
   - Verify `src/lib/providers/esimaccess.ts` against the real docs (docs are JS-rendered; read in a browser) and fix endpoints/units.
   - Implement `src/lib/providers/esimhub.ts` against the eSIMHub sandbox.
   - Add provider webhooks (order ready / usage) and regional plan mapping.
   - Run the **price comparison basket** (Egypt 5GB 7d, France 10GB 15d, Europe 10GB 30d, Turkey 5GB 7d) on both; report a table to Touseef.
7. **Content:** top 20 destinations have hand-written copy (`src/lib/catalog/editorial.ts`, 2026-12-13). Next: more destinations and topic guides (e.g. travel tips per country), and a review of the copy by Touseef/client.
8. **Client details needed (Touseef gets them):** company legal name + address, support email, WhatsApp number, Trustpilot link, legal review of `/terms`, `/privacy`, `/refund-policy`, `/cookies`.
9. Nice to have: password reset email, order confirmation for pending provider orders via webhook, analytics after cookie consent, OG images.

## Waiting on others
- Provider API keys (eSIMHub test key, eSIM Access access code) — Touseef puts them in `.env`.
- Domain purchase and go-live approval for Stripe live mode.
