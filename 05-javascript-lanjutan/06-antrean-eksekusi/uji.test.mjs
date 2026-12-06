import assert from 'node:assert/strict';
import { test } from 'node:test';
import { traceSequence } from './latihan.mjs';

test('laporan awal sinkron dan laporan akhir berurutan', async () => {
  const trace = [];
  const done = traceSequence((step) => trace.push(step));

  assert.ok(done instanceof Promise);
  assert.deepEqual(trace, ['sinkron']);
  await Promise.resolve();
  assert.deepEqual(trace, ['sinkron', 'microtask']);
  await done;
  assert.deepEqual(trace, ['sinkron', 'microtask', 'timer']);
});
