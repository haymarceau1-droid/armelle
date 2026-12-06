// GET /api/verify?quiz=NN&token=... -> {paid:boolean}
import { json, checkToken } from '../_lib/util.js';
export async function onRequestGet({ request, env }) {
  const u = new URL(request.url);
  return json({ paid: await checkToken(env, u.searchParams.get('quiz'), u.searchParams.get('token')) });
}
