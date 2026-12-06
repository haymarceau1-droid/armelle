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

## Ads tracking
Paste your pixel IDs in `public/config.js` (`META_PIXEL_ID`, `TIKTOK_PIXEL_ID`). Nothing loads while they are empty.
With IDs set, a consent banner appears (required for EU/UK visitors); after consent the pixels load and the funnel events fire:
`PageView` → `ViewContent` (quiz intro) → `QuizStart` → `Lead` / `CompleteRegistration` (quiz finished) → `InitiateCheckout` → `Purchase` / `CompletePayment` (3.99 USD).

## Languages
English, French, Spanish. UI strings in `public/i18n.js`; quiz translations in `content/i18n/<lang>/NN.txt`
(line-by-line mirror of the English quiz, see `node scripts/extract.mjs NN`). Build: `node scripts/build.mjs && node scripts/i18n-build.mjs`.

## Notes
- The paywall is enforced in the UI: the full text of each result ships in the quiz JSON. That is acceptable for entertainment quizzes; to hard-gate, serve `full` from an API route after `verify`.
- Entertainment disclaimer on every result, in the footer and in the terms.
- Before launch: set the contact address in `public/legal.js` (hello@aurelle.co by default) and your domain in `index.html` / `sitemap.xml` if not aurelle.co.
