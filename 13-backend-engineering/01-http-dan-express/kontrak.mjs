import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';

export function checkStatusContract(name, createServer) {
  test(name + ' · kontrak status HTTP', async (context) => {
    const server = createServer();
    context.after(() => {
      server.closeAllConnections();
      return new Promise((resolve) => server.close(resolve));
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const address = 'http://127.0.0.1:' + server.address().port;

    await context.test('GET /status memberi data JSON', async () => {
      const response = await fetch(address + '/status?lang=id');
      assert.equal(response.status, 200);
      assert.match(response.headers.get('content-type'), /^application\/json\b/i);
      assert.deepEqual(await response.json(), { status: 'siap' });
    });

    await context.test('HEAD membalas status dan header tanpa badan', async () => {
      const response = await fetch(address + '/status', { method: 'HEAD' });
      assert.equal(response.status, 200);
      assert.match(response.headers.get('content-type'), /^application\/json\b/i);
      assert.equal(await response.text(), '');
    });

    await context.test('metode lain ditolak dengan daftar metode', async () => {
      const response = await fetch(address + '/status', { method: 'POST' });
      assert.equal(response.status, 405);
      assert.equal(response.headers.get('allow'), 'GET, HEAD');
      assert.deepEqual(await response.json(), { error: 'Metode tidak didukung' });
    });

    await context.test('rute tak dikenal tetap berformat JSON', async () => {
      for (const path of ['/absen', '/STATUS', '/status/']) {
        const response = await fetch(address + path);
        assert.equal(response.status, 404);
        assert.deepEqual(await response.json(), { error: 'Rute tidak ditemukan' });
      }
    });
  });
}
