// Cloudflare Worker entry: /api/* routes, everything else served from static assets.
import { onRequestPost as checkout } from '../functions/api/checkout.js';
import { onRequestGet as claim } from '../functions/api/claim.js';
import { onRequestGet as verify } from '../functions/api/verify.js';
import { onRequestPost as webhook } from '../functions/api/webhook.js';

const routes = {
  'POST /api/checkout': checkout,
  'GET /api/claim': claim,
  'GET /api/verify': verify,
  'POST /api/webhook': webhook,
};

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname.startsWith('/api/')) {
      const h = routes[`${request.method} ${pathname}`];
      if (!h) return new Response('Not found', { status: 404 });
      try { return await h({ request, env }); }
      catch { return new Response(JSON.stringify({ error: 'server error' }), { status: 500, headers: { 'content-type': 'application/json' } }); }
    }
    return env.ASSETS.fetch(request);
  },
};
