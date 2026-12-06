import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { createLabServer } from '../layanan/server.mjs';

test('memisahkan readiness, liveness, versi dan path yang tidak dikenal', async (context) => {
  const { server, drain } = createLabServer('uji-1');
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  context.after(() => new Promise((resolve) => server.close(resolve)));
  const base = new URL('http://127.0.0.1');
  base.port = server.address().port;
  async function request(path, options) {
    const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(1_500), ...options });
    return { status: response.status, body: await response.text() };
  }
  assert.deepEqual(await request('/'), { status: 200, body: '{"version":"uji-1"}' });
  assert.deepEqual(await request('/ready'), { status: 200, body: 'ready' });
  assert.deepEqual(await request('/ready', { method: 'POST' }), { status: 405, body: '' });
  assert.deepEqual(await request('/absen'), { status: 404, body: 'not found' });
  drain();
  assert.deepEqual(await request('/ready'), { status: 503, body: 'draining' });
  assert.deepEqual(await request('/live'), { status: 200, body: 'live' });
});
