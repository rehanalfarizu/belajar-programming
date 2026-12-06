import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildAllocation, inMemoryAllocation } from './alokasi.mjs';

test('aturan menerima port dan jam yang dapat diganti', async () => {
  const calls = [];
  const allocate = buildAllocation({
    repository: { tryReserve: (request) => { calls.push(request); return { outcome: 'accepted' }; } },
    now: () => 42,
  });
  assert.deepEqual(await allocate({ requestId: '', seats: 0 }), { outcome: 'invalid' });
  assert.deepEqual(calls, []);
  assert.deepEqual(await allocate({ requestId: 'A', seats: 2 }), { outcome: 'accepted' });
  assert.deepEqual(calls, [{ requestId: 'A', seats: 2, at: 42 }]);
});

test('retry identik tidak mengurangi kapasitas dua kali', async () => {
  const allocate = buildAllocation({ repository: inMemoryAllocation(3), now: () => 25 });
  const request = { requestId: 'A', seats: 2 };
  const first = await allocate(request);
  assert.deepEqual(await allocate(request), first);
  assert.deepEqual(await allocate({ ...request, seats: 1 }), { outcome: 'conflict' });
  assert.deepEqual(await allocate({ requestId: 'B', seats: 2 }), { outcome: 'full' });
});
