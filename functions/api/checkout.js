// POST /api/checkout {quiz} -> {url}: creates a Stripe Checkout Session ($3.99 one-time). Price is fixed server-side.
import { json, validQuiz, stripe } from '../_lib/util.js';
export async function onRequestPost({ request, env }) {
  let body; try { body = await request.json(); } catch { return json({ error: 'bad request' }, 400); }
  if (!validQuiz(body.quiz)) return json({ error: 'bad quiz' }, 400);
  const origin = new URL(request.url).origin;
  const params = {
    mode: 'payment',
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'usd',
    'line_items[0][price_data][unit_amount]': String(env.PRICE_CENTS || 399),
    'line_items[0][price_data][product_data][name]': `Aurelle — full result (quiz ${body.quiz})`,
    'metadata[quiz]': body.quiz,
    'payment_intent_data[metadata][quiz]': body.quiz,
    success_url: `${origin}/quiz.html?q=${body.quiz}&paid=1&session={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/quiz.html?q=${body.quiz}`,
  };
  try { const s = await stripe(env, 'checkout/sessions', params, 'POST'); return json({ url: s.url }); }
  catch (e) { return json({ error: 'checkout failed' }, 502); }
}
