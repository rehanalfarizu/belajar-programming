import { createServer } from 'node:http';
import { remaining } from '../01-unit-dan-kasus/contoh.mjs';

export function createAvailabilityServer(load) {
  return createServer(async (request, response) => {
    response.setHeader('Content-Type', 'application/json');
    if (request.url !== '/availability') {
      response.statusCode = 404;
      response.end(JSON.stringify({ error: 'Rute tidak ditemukan' }));
      return;
    }

    if (request.method !== 'GET') {
      response.statusCode = 405;
      response.setHeader('Allow', 'GET');
      response.end(JSON.stringify({ error: 'Metode tidak didukung' }));
      return;
    }

    try {
      const input = await load();
      const result = remaining(input?.capacity, input?.reserved);
      if (result === null) {
        response.statusCode = 502;
        response.end(JSON.stringify({ error: 'Sumber tidak sah' }));
        return;
      }
      response.end(JSON.stringify({ remaining: result }));
    } catch {
      response.statusCode = 503;
      response.end(JSON.stringify({ error: 'Sumber tidak tersedia' }));
    }
  });
}
