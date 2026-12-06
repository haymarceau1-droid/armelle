const enc = new TextEncoder();
export const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
export const validQuiz = q => typeof q === 'string' && /^\d{2}$/.test(q) && +q >= 1 && +q <= 30;
export const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
export async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(msg)));
}
export function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0;
}
export async function stripe(env, path, params, method = 'GET') {
  const opt = { method, headers: { authorization: `Bearer ${env.STRIPE_SECRET_KEY}` } };
  let url = `https://api.stripe.com/v1/${path}`;
  if (method === 'POST') { opt.body = new URLSearchParams(params); opt.headers['content-type'] = 'application/x-www-form-urlencoded'; }
  const r = await fetch(url, opt); const j = await r.json();
  if (!r.ok) throw new Error(j.error?.message || 'stripe error');
  return j;
}
export const makeToken = async (env, quiz, session) => `${session}.${await hmac(env.TOKEN_SECRET, `${quiz}.${session}`)}`;
export async function checkToken(env, quiz, token) {
  if (!validQuiz(quiz) || typeof token !== 'string') return false;
  const i = token.lastIndexOf('.'); if (i < 1) return false;
  const session = token.slice(0, i), sig = token.slice(i + 1);
  if (!safeEqual(sig, await hmac(env.TOKEN_SECRET, `${quiz}.${session}`))) return false;
  if (env.DB) { const row = await env.DB.prepare('SELECT 1 FROM refunded WHERE session_id = ?').bind(session).first(); if (row) return false; }
  return true;
}
