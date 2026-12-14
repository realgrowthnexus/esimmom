# Handoff — next session

**For the next Claude session.** Read `CLAUDE.md` first. Talk to Touseef in Roman Urdu; write everything in the repo in English.

## Where we are (2026-12-11)
First version is built and works end to end with mock data (see `CLAUDE.md` > Current status). PR open from `claude/confident-rubin-c4ckwc`. Not deployed.

## Next steps (in order; ask Touseef before anything irreversible)
1. **Review feedback** on the PR from Touseef; apply changes.
2. **Supabase:** Touseef is creating a new free org for eSIM Mom; then create a project in eu-west-2 (London). Run `supabase/migrations/*.sql`, put `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` in Vercel env (never in chat/code).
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
