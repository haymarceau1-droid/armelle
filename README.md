# Aurelle

Premium personality quizzes: 30 quizzes × 40 questions, free to take, full result behind a one-time $3.99 paywall (Stripe Checkout).
Design source: Figma file `YJvr8VS44CgpDaisxWVr35` (burgundy editorial DA).

## Stack
Cloudflare Worker (`src/worker.js`) serving `public/` as static assets and `/api/*` from `functions/api`. No framework.

- `content/NN.txt` — one file per quiz (title, category, mode, results, 40 questions). Modes: `type` (archetype), `tier` (points by option position, low to high), `quiz` (first option is the correct answer; the engine shuffles).
- `node scripts/build.mjs` — validates (40 questions each) and builds `public/data/quizzes/NN.json` + `public/data/index.json`. Re-run after editing `content/`.
- `quiz.html` + `quiz.js` — engine (progress saved in localStorage), paywall, paid view. `card.js` — 1080×1920 shareable card on canvas.
- `functions/api/checkout.js` creates the Checkout Session (price fixed server-side), `claim.js` exchanges a paid session for an HMAC token, `verify.js` checks it, `webhook.js` verifies Stripe's signature and revokes on refund (optional D1, see `schema.sql`).

## Run locally
```
node scripts/build.mjs && node scripts/test-api.mjs
cd public && python3 -m http.server   # static pages only
npx wrangler dev        # with the API (copy .dev.vars.example to .dev.vars)
```

## Deploy (Cloudflare Workers Builds, connected to this repo)
1. Push to `main`: Workers Builds runs `npx wrangler deploy` (config in `wrangler.toml`).
2. Secrets: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `TOKEN_SECRET` (long random). Optional `PRICE_CENTS` (default 399).
3. Stripe: add a webhook to `/api/webhook` for `charge.refunded`; verify the domain for Apple Pay in the Stripe dashboard.

## Notes
- The paywall is enforced in the UI: the full text of each result ships in the quiz JSON. That is acceptable for entertainment quizzes; to hard-gate, serve `full` from an API route after `verify`.
- Entertainment disclaimer on every result, in the footer and in the terms.
- TODO: contact page and email in privacy/terms, analytics (privacy-friendly), OG images, a proper 404.
