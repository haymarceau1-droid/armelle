# Aurelle

Premium personality quizzes: 30 quizzes × 40 questions, free to take, full result behind a one-time paywall (Stripe Checkout planned).
Design source: Figma file `YJvr8VS44CgpDaisxWVr35` (burgundy editorial DA).

Static site, no build step: `python3 -m http.server` then open `index.html`.
- `index.html` landing, `quiz.html` quiz engine, `data/quizzes.js` quizzes and archetypes.
- TODO: 40 questions for quiz 01 (8 so far), quizzes 02–30, Stripe Checkout via Cloudflare Worker + D1, share cards.
