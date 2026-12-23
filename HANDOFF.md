# Handoff — next session

**For the next Claude session.** Read `CLAUDE.md` first. Talk to Touseef in Roman Urdu; write everything in the repo in English.

## Where we are (2026-12-23)
The first version works end to end with mock data and is live on the Hostinger preview (see `CLAUDE.md` > Current status). PR #9 restores the Supabase store and the top 20 destination copy; the preview has not been redeployed with them.

## Next steps (in order; ask Touseef before anything irreversible)
1. **Supabase access:** find out which account owns the `esimmom` project (eu-west-2) and check that it is running. If it is gone, create a new one, run `supabase/migrations/*.sql`, deploy `supabase/functions/store` and set a new store secret.
2. **Redeploy the preview** after PR #9 is merged and Touseef approves, then place a test order and confirm that it is stored in Supabase.
3. **Hosting:** preview is live on Hostinger (see `CLAUDE.md` > Stack and Gotchas for how to redeploy). Still to set: `ADMIN_EMAILS`, Supabase, Stripe test keys, Resend key.
4. **Stripe test mode:** create webhook endpoint `<site>/api/stripe/webhook` for `checkout.session.completed` (+ `async_payment_succeeded`); test a payment with card 4242 4242 4242 4242.
5. **Resend:** verify the sending domain once the domain is bought (domain purchase needs Touseef's OK).
6. **Providers:** when keys are in `.env`:
   - Verify `src/lib/providers/esimaccess.ts` against the real docs (docs are JS-rendered; read in a browser) and fix endpoints/units.
   - Implement `src/lib/providers/esimhub.ts` against the eSIMHub sandbox.
   - Add provider webhooks (order ready / usage) and regional plan mapping.
   - Run the **price comparison basket** (Egypt 5GB 7d, France 10GB 15d, Europe 10GB 30d, Turkey 5GB 7d) on both; report a table to Touseef.
7. **Content:** Touseef or the client reviews the top 20 destination copy (`src/lib/catalog/editorial.ts`). Then more destinations and topic guides, to reach 180+ indexable pages.
8. **Client details needed (Touseef gets them):** company legal name + address, support email, WhatsApp number, Trustpilot link, legal review of `/terms`, `/privacy`, `/refund-policy`, `/cookies`.
9. Nice to have: password reset email, order confirmation for pending provider orders via webhook, analytics after cookie consent, OG images.

## Waiting on others
- Provider API keys (eSIMHub test key, eSIM Access access code) — Touseef puts them in `.env`.
- Domain purchase and go-live approval for Stripe live mode.
