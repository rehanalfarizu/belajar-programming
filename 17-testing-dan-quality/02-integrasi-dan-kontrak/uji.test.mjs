import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { createAvailabilityServer } from './status.mjs';

for (const fixture of [
  { name: 'nol adalah sukses', load: async () => ({ capacity: 6, reserved: 6 }), status: 200, body: { remaining: 0 } },
  { name: 'tipe data salah', load: async () => ({ capacity: '6', reserved: 6 }), status: 502, body: { error: 'Sumber tidak sah' } },
  { name: 'loader menolak', load: async () => { throw new Error('detail fixture'); }, status: 503, body: { error: 'Sumber tidak tersedia' } },
]) {
  test(fixture.name, async (context) => {
    const server = createAvailabilityServer(fixture.load).listen(0, '127.0.0.1');
    await once(server, 'listening');
    context.after(() => new Promise((resolve) => server.close(resolve)));
    const base = 'http://127.0.0.1:' + server.address().port;
    const response = await fetch(base + '/availability');
    assert.equal(response.status, fixture.status);
    assert.match(response.headers.get('content-type'), /^application\/json/);
    assert.deepEqual(await response.json(), fixture.body);
    assert.equal((await fetch(base + '/missing')).status, 404);
    const disallowed = await fetch(base + '/availability', { method: 'POST' });
    assert.equal(disallowed.status, 405);
    assert.equal(disallowed.headers.get('allow'), 'GET');
  });
}
