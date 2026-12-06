// GET /api/claim?quiz=NN&session=cs_... -> {token}: only if Stripe says that session is paid for that quiz.
import { json, validQuiz, stripe, makeToken } from '../_lib/util.js';
export async function onRequestGet({ request, env }) {
  const u = new URL(request.url), quiz = u.searchParams.get('quiz'), session = u.searchParams.get('session');
  if (!validQuiz(quiz) || !/^cs_[A-Za-z0-9_]+$/.test(session || '')) return json({ error: 'bad request' }, 400);
  try {
    const s = await stripe(env, `checkout/sessions/${session}`);
    if (s.payment_status !== 'paid' || s.metadata?.quiz !== quiz) return json({ error: 'not paid' }, 402);
    return json({ token: await makeToken(env, quiz, session) });
  } catch { return json({ error: 'not found' }, 404); }
}
