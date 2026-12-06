import { once } from 'node:events';
import { createServer as createHttp } from 'node:http';
import { createServer as createHttps, request as httpsRequest } from 'node:https';

export function buildApp() {
  let ready = true;
  const server = createHttp((req, res) => {
    if (req.method !== 'GET') {
      res.writeHead(405, { Allow: 'GET' }).end();
      return;
    }
    if (req.url === '/health') {
      res.writeHead(ready ? 200 : 503).end(ready ? 'ready' : 'draining');
      return;
    }
    res.writeHead(404).end('missing');
  });
  return { server, beginDrain: () => { ready = false; } };
}

export async function startLocal(server) {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return server.address().port;
}

export function stopLocal(server) {
  return new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
    server.closeIdleConnections();
  });
}

export function buildProxy({ key, cert, upstreamPort }) {
  return createHttps({ key, cert }, async (req, res) => {
    if (req.method !== 'GET' || req.url !== '/health') {
      res.writeHead(404).end();
      return;
    }
    try {
      const upstream = await fetch(new URL('/health', 'http://127.0.0.1:' + upstreamPort), {
        signal: AbortSignal.timeout(500),
      });
      const body = await upstream.text();
      res.writeHead(upstream.status).end(body);
    } catch {
      res.writeHead(502).end('upstream unavailable');
    }
  });
}

export function requestHealth(port, ca, servername = 'localhost') {
  return new Promise((resolve, reject) => {
    const req = httpsRequest({
      hostname: '127.0.0.1',
      port,
      path: '/health',
      ca,
      servername,
      signal: AbortSignal.timeout(2_000),
    }, (res) => {
      const tls = res.socket.getProtocol();
      res.setEncoding('utf8');
      let body = '';
      res.on('data', (text) => { body += text; });
      res.on('error', reject);
      res.on('end', () => resolve({ status: res.statusCode, body, tls }));
    });
    req.on('error', reject);
    req.end();
  });
}
