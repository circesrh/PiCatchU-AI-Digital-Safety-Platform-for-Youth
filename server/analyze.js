// POST /api/analyze handler, shared by the Worker and the Pages Function
// Calls Gemini on the server so the API key never reaches the browser.
// Set GEMINI_API_KEY as an encrypted secret (Variables and Secrets) in Cloudflare.
const MODELS = [
  'gemini-3.1-flash-lite-preview',
  'gemini-3-flash-preview',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash'
];
const MAX_BODY_BYTES = 6 * 1024 * 1024;
const MAX_TURNS = 40;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });

export async function handleAnalyze(request, env) {
  if (!env.GEMINI_API_KEY) {
    return json({ error: { message: 'Server is missing GEMINI_API_KEY' } }, 500);
  }

  const length = Number(request.headers.get('content-length') || 0);
  if (length > MAX_BODY_BYTES) {
    return json({ error: { message: 'Request too large' } }, 413);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: { message: 'Invalid JSON' } }, 400);
  }

  if (!body || !Array.isArray(body.contents) || body.contents.length === 0 || body.contents.length > MAX_TURNS) {
    return json({ error: { message: 'Invalid request' } }, 400);
  }

  // Settings are fixed here so callers can't raise the cost per request.
  const payload = {
    contents: body.contents,
    generationConfig: { temperature: 0.4, maxOutputTokens: 1024 }
  };

  let last = { status: 502, message: 'No model responded' };

  for (const model of MODELS) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': env.GEMINI_API_KEY
        },
        body: JSON.stringify(payload)
      }
    );

    if (res.ok) {
      return json(await res.json());
    }

    let message = '';
    try {
      message = (await res.json())?.error?.message || '';
    } catch {
      message = '';
    }
    last = { status: res.status, message: message || 'Unknown error' };

    // Only try the next model when this one is busy.
    if (res.status !== 503 && res.status !== 429) break;
  }

  return json({ error: { message: last.message } }, last.status >= 400 ? last.status : 502);
}
