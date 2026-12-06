import { createServer } from 'node:http';

export function createNativeServer() {
  return createServer((request, response) => {
    const path = request.url.split('?', 1)[0];
    response.setHeader('Content-Type', 'application/json; charset=utf-8');

    if (path !== '/status') {
      response.writeHead(404);
      response.end(JSON.stringify({ error: 'Rute tidak ditemukan' }));
      return;
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' });
      response.end(JSON.stringify({ error: 'Metode tidak didukung' }));
      return;
    }

    response.writeHead(200);
    response.end(JSON.stringify({ status: 'siap' }));
  });
}

if (import.meta.main) {
  createNativeServer().listen(3000, '127.0.0.1', () => {
    console.log('HTTP bawaan berjalan pada http://127.0.0.1:3000');
  });
}
