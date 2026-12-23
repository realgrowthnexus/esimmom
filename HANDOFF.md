# Handoff — next session

**For the next Claude session.** Read `CLAUDE.md` first. Talk to Touseef in Roman Urdu; write everything in the repo in English.

## Where we are (2026-12-23)
The first version works end to end with mock data and is live on the Hostinger preview (see `CLAUDE.md` > Current status). PRs #4, #5 and #6 were reverted on 2026-12-14.

## Next steps (in order; ask Touseef before anything irreversible)
1. **Ask Touseef:** restore PR #5 (Supabase store) and PR #6 (top 20 destination copy) without the PR #4 hero?
2. **Supabase:** a project `esimmom` (eu-west-2) was set up on 2026-12-11 for PR #5, but it was not visible to the connected Supabase account on 2026-12-23. Confirm which account owns it. Orders must not go live on the JSON store.
3. **Hosting:** preview is live on Hostinger (see `CLAUDE.md` > Stack and Gotchas for how to redeploy). Still to set: `ADMIN_EMAILS`, Supabase, Stripe test keys, Resend key.
4. **Stripe test mode:** create webhook endpoint `<site>/api/stripe/webhook` for `checkout.session.completed` (+ `async_payment_succeeded`); test a payment with card 4242 4242 4242 4242.
5. **Resend:** verify the sending domain once the domain is bought (domain purchase needs Touseef's OK).
6. **Providers:** when keys are in `.env`:
   - Verify `src/lib/providers/esimaccess.ts` against the real docs (docs are JS-rendered; read in a browser) and fix endpoints/units.
   - Implement `src/lib/providers/esimhub.ts` against the eSIMHub sandbox.
   - Add provider webhooks (order ready / usage) and regional plan mapping.
   - Run the **price comparison basket** (Egypt 5GB 7d, France 10GB 15d, Europe 10GB 30d, Turkey 5GB 7d) on both; report a table to Touseef.
7. **Content:** hand-written copy for the top 20 destinations and guides (templates are a starting point); reach 180+ pages (more destinations/guides in `src/lib/catalog/`).
8. **Client details needed (Touseef gets them):** company legal name + address, support email, WhatsApp number, Trustpilot link, legal review of `/terms`, `/privacy`, `/refund-policy`, `/cookies`.
9. Nice to have: password reset email, order confirmation for pending provider orders via webhook, analytics after cookie consent, OG images.

## Waiting on others
- Provider API keys (eSIMHub test key, eSIM Access access code) — Touseef puts them in `.env`.
- Domain purchase and go-live approval for Stripe live mode.
