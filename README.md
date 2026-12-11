# eSIM Mom

Travel eSIM store for UK travellers: pick a country, pay online, get the eSIM QR code instantly. No app needed.

Project brain: `CLAUDE.md`. Current task: `HANDOFF.md`.

## Run locally

```bash
npm install
cp .env.example .env   # all values optional for local dev
npm run dev            # http://localhost:3000
```

With no keys the site uses mock eSIM plans, a test payment page, a local JSON database (`.data/`) and writes emails to `.data/outbox/`.
To open `/admin`, set `ADMIN_EMAILS=you@example.com` and sign up with that email.
