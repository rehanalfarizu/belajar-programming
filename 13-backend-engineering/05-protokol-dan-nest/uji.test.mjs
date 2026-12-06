import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import { test } from 'node:test';
import WebSocket from 'ws';
import { createNestLab, makeLabVerifier, readGraph, readRpc, socketStatus } from './protokol.mjs';

test('GraphQL memilih field dan menolak field di luar schema', async () => {
  const result = await readGraph('{ status { state } }');
  assert.equal(result.data.status.state, 'siap');
  assert.deepEqual(Object.keys(result.data.status), ['state']);
  assert.ok((await readGraph('{ status { other } }')).errors.length > 0);
});

test('WebSocket mengembalikan status dan menutup pesan di luar kontrak', async (context) => {
  const server = socketStatus();
  await once(server, 'listening');
  const client = new WebSocket('ws://127.0.0.1:' + server.address().port);
  context.after(() => {
    client.terminate();
    return new Promise((resolve) => server.close(resolve));
  });
  await once(client, 'open');
  const reception = once(client, 'message');
  client.send('status');
  assert.deepEqual(JSON.parse((await reception)[0]), { state: 'siap' });
  const closed = once(client, 'close');
  client.send('tidak-dikenal');
  assert.equal((await closed)[0], 1008);
});

test('gRPC memakai kontrak proto pada loopback', async () => {
  assert.equal((await readRpc()).state, 'siap');
});

test('JWT menolak audience lain dan waktu setelah expiry', async () => {
  const lab = makeLabVerifier(randomBytes(32));
  const now = new Date('2026-12-04T00:00:00Z');
  const token = await lab.issue('pelajar-fiktif', now);
  assert.equal(await lab.verify(token, now), 'pelajar-fiktif');
  await assert.rejects(lab.verify(token, now, 'audience-lain'));
  await assert.rejects(lab.verify(token, new Date(now.getTime() + 60_001)));
});

test('NestJS menghubungkan provider ke controller melalui DI', async (context) => {
  const app = await createNestLab();
  context.after(() => app.close());
  await app.listen(0, '127.0.0.1');
  const port = app.getHttpServer().address().port;
  const response = await fetch('http://127.0.0.1:' + port + '/status');
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { state: 'siap' });
});
