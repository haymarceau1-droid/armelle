// POST /api/webhook: Stripe signed events. Verifies the signature, then revokes access on refund (needs D1 binding "DB").
import { json, hmac, safeEqual } from '../_lib/util.js';
export async function onRequestPost({ request, env }) {
  const raw = await request.text(), header = request.headers.get('stripe-signature') || '';
  const parts = Object.fromEntries(header.split(',').map(p => p.split('=')));
  const t = parts.t, sig = parts.v1;
  if (!t || !sig || Math.abs(Date.now() / 1000 - +t) > 300) return json({ error: 'bad signature' }, 400);
  if (!safeEqual(sig, await hmac(env.STRIPE_WEBHOOK_SECRET, `${t}.${raw}`))) return json({ error: 'bad signature' }, 400);
  const event = JSON.parse(raw);
  if (event.type === 'charge.refunded' && env.DB) {
    const pi = event.data.object.payment_intent;
    const list = await fetch(`https://api.stripe.com/v1/checkout/sessions?payment_intent=${pi}&limit=1`, { headers: { authorization: `Bearer ${env.STRIPE_SECRET_KEY}` } }).then(r => r.json());
    const id = list.data?.[0]?.id;
    if (id) await env.DB.prepare('INSERT OR IGNORE INTO refunded (session_id) VALUES (?)').bind(id).run();
  }
  return json({ received: true });
}
