import { createServer } from 'node:http';

export function createGreetingServer() {
  return createServer((request, response) => {
    if (request.url === '/status') {
      response.setHeader('Content-Type', 'application/json; charset=utf-8');
      response.end(JSON.stringify({ status: 'siap' }));
      return;
    }

    response.setHeader('Content-Type', 'text/plain; charset=utf-8');
    if (request.url === '/') {
      response.end('Halo dari server');
      return;
    }

    response.statusCode = 404;
    response.end('Rute tidak ditemukan');
  });
}

if (import.meta.main) {
  createGreetingServer().listen(3000, '127.0.0.1');
}
