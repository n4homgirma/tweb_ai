import http from 'http';
import os from 'os';
import path from 'path';
import {readFileSync} from 'fs';

/**
 * Forwards the dev server's `/ai/*` to the local AI backend (`ai_backend/`, 127.0.0.1:8765 by default) and adds
 * its bearer token on the Node side, so the page calls its own origin (no CORS) and the token never reaches the
 * browser. See AI_LAYER_REBUILD.md §2.7.
 *
 * The token is read per request, so a backend started after the dev server (which creates the token on its first
 * run) works without a restart. Only same-origin requests to a loopback host are forwarded: anything that can
 * reach this route spends the token, so another site's page (a cross-origin fetch, a DNS-rebound host name)
 * must not.
 */
const PREFIX = '/ai';
const TIMEOUT_MS = 25_000; // above the client's 20 s, which is above the backend's 18 s deadline
const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]', '::1']);

const backendUrl = new URL(process.env.TWEB_AI_BACKEND_URL || 'http://127.0.0.1:8765');
const tokenPath = process.env.TWEB_AI_TOKEN_PATH || path.join(os.homedir(), '.tdesktop_ai', 'token');

function readToken() {
  try {
    return readFileSync(tokenPath, 'utf8').trim();
  } catch{
    return '';
  }
}

function hostnameOf(host) {
  try {
    return new URL(`http://${host}`).hostname;
  } catch{
    return '';
  }
}

function isAllowed(req) {
  const host = req.headers.host || '';
  const hostname = hostnameOf(host);
  if(!LOOPBACK_HOSTS.has(hostname) && !hostname.endsWith('.localhost')) return false;

  const site = req.headers['sec-fetch-site'];
  if(site && site !== 'same-origin' && site !== 'none') return false;

  const origin = req.headers.origin;
  if(origin) {
    try {
      if(new URL(origin).host !== host) return false;
    } catch{
      return false;
    }
  }
  return true;
}

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

export default function aiBackendProxyPlugin() {
  return {
    name: 'tweb-ai-backend-proxy',
    apply: 'serve',
    configureServer(server) {
      // Added directly, not from a returned hook: runs before Vite's own middlewares.
      server.middlewares.use(PREFIX, (req, res) => {
        if(!isAllowed(req)) {
          sendJson(res, 403, {error: 'forbidden', request_id: ''});
          req.resume();
          return;
        }

        const headers = {};
        if(req.headers['content-type']) headers['content-type'] = req.headers['content-type'];
        if(req.headers['content-length']) headers['content-length'] = req.headers['content-length'];
        const token = readToken();
        if(token) headers.authorization = `Bearer ${token}`;

        const upstream = http.request({
          protocol: backendUrl.protocol,
          hostname: backendUrl.hostname,
          port: backendUrl.port,
          method: req.method,
          path: req.url || '/', // connect strips the mount prefix
          headers,
          timeout: TIMEOUT_MS
        }, (upstreamRes) => {
          res.statusCode = upstreamRes.statusCode || 502;
          const contentType = upstreamRes.headers['content-type'];
          if(contentType) res.setHeader('Content-Type', contentType);
          upstreamRes.pipe(res);
        });

        upstream.on('timeout', () => upstream.destroy(new Error('timeout')));
        upstream.on('error', (err) => {
          if(res.headersSent) {
            res.destroy();
            return;
          }
          // 503 = the backend is not reachable (not running, wrong port): the client shows "AI backend unavailable".
          const timedOut = err.message === 'timeout';
          sendJson(res, timedOut ? 504 : 503, {error: timedOut ? 'timeout' : 'backend_unavailable', request_id: ''});
        });

        req.pipe(upstream);
      });
    }
  };
}
