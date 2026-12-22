// Cloudflare Worker: serves the built site and handles POST /api/analyze
import { handleAnalyze } from '../server/analyze.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/analyze') {
      if (request.method !== 'POST') {
        return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      }
      return handleAnalyze(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};
