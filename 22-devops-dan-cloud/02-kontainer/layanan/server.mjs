import { createServer } from 'node:http';

export function createLabServer(version) {
  let ready = true;
  const server = createServer((request, response) => {
    if (request.method !== 'GET') {
      response.writeHead(405, { Allow: 'GET' }).end();
      return;
    }
    if (request.url === '/live') {
      response.writeHead(200).end('live');
      return;
    }
    if (request.url === '/ready') {
      response.writeHead(ready ? 200 : 503).end(ready ? 'ready' : 'draining');
      return;
    }
    if (request.url === '/') {
      response.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ version }));
      return;
    }
    response.writeHead(404).end('not found');
  });
  return {
    server,
    drain: () => { ready = false; },
  };
}

if (import.meta.main) {
  const { server, drain } = createLabServer(process.env.RELEASE_VERSION ?? 'local');
  server.listen(Number(process.env.PORT ?? 8080), process.env.HOST ?? '127.0.0.1');
  function shutdown() {
    drain();
    const deadline = setTimeout(() => server.closeAllConnections(), 5_000);
    deadline.unref();
    server.close((error) => {
      clearTimeout(deadline);
      if (error) process.exitCode = 1;
    });
  }
  process.once('SIGTERM', shutdown);
  process.once('SIGINT', shutdown);
}
