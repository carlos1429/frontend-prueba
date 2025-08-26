export const config = { runtime: 'edge' };

const DEFAULT_BASE = 'http://46.202.88.87:8010/usuarios/api';

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  }
}

export default async function handler(req) {
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/api\/proxy/, '');
  const targetBase = process.env.TARGET_API_BASE || DEFAULT_BASE;
  const targetUrl = targetBase + path + url.search;

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders() });
  }

  const headers = new Headers(req.headers);
  headers.delete('host'); // ensure host header isn't forwarded

  const init = {
    method: req.method,
    headers,
    body: ['GET','HEAD'].includes(req.method) ? undefined : req.body
  };

  const upstream = await fetch(targetUrl, init);
  const respHeaders = new Headers(upstream.headers);
  const cors = corsHeaders();
  Object.entries(cors).forEach(([k,v]) => respHeaders.set(k,v));

  return new Response(upstream.body, { status: upstream.status, headers: respHeaders });
}
