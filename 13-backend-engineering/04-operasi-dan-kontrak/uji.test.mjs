import assert from 'node:assert/strict';
import { createHmac, randomBytes } from 'node:crypto';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createOperations } from './operasi.mjs';

test('memeriksa cache, antrean, unggahan, webhook, dan log', async (context) => {
  let now = 0;
  let reads = 0;
  const logs = [];
  const secret = randomBytes(32);
  const { app, processNext } = createOperations({
    readSummary: async () => ({ count: ++reads }),
    secret,
    clock: () => now,
    log: (entry) => logs.push(entry),
  });

  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  context.after(() => new Promise((resolve) => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;

  async function summary() {
    return fetch(base + '/summary').then((response) => response.json());
  }

  assert.deepEqual(await summary(), { count: 1 });
  assert.deepEqual(await summary(), { count: 1 });
  now = 5000;
  assert.deepEqual(await summary(), { count: 2 });

  const job = await fetch(base + '/jobs', { method: 'POST' });
  assert.equal(job.status, 202);
  assert.equal(job.headers.get('location'), '/jobs/1');
  assert.equal((await job.json()).state, 'waiting');
  assert.equal(processNext(), true);
  assert.equal((await (await fetch(base + '/jobs/1')).json()).state, 'done');
  assert.equal(processNext(), false);

  const note = await fetch(base + '/notes', { method: 'POST', body: 'Catatan' });
  assert.equal(note.status, 201);
  assert.deepEqual(await note.json(), { bytes: 7 });
  const tooLong = await fetch(base + '/notes', { method: 'POST', body: 'a'.repeat(1025) });
  assert.equal(tooLong.status, 413);

  async function event(body, supplied) {
    const signature = supplied ?? createHmac('sha256', secret).update(body).digest('hex');
    return fetch(base + '/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Lab-Signature': signature },
      body,
    });
  }

  const body = JSON.stringify({ id: 'agenda-1', at: now });
  assert.equal((await event(body, '0'.repeat(64))).status, 401);
  assert.equal((await event(body)).status, 202);
  assert.deepEqual(await (await event(body)).json(), { accepted: true, repeated: true });
  now += 300_001;
  assert.equal((await event(body)).status, 400);

  const contract = JSON.parse(readFileSync(new URL('./openapi.json', import.meta.url)));
  assert.equal(contract.openapi, '3.1.0');
  assert.ok(contract.paths['/jobs'].post.responses['202']);
  assert.ok(logs.length > 5);
  assert.ok(logs.every((entry) => Object.keys(entry).join(',') === 'method,status,durationMs'));
});
