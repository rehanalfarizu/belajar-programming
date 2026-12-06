import assert from 'node:assert/strict';
import { test } from 'node:test';
import { toReport } from './contoh.mjs';

test('pemanggil lama masih dapat memakai id dan nol sebagai count', () => {
  const result = toReport({ id: 'a', count: 0 });
  assert.equal(result.id, 'a');
  assert.equal(result.count, 0);
  assert.equal(result.label, 'Belum diberi nama');
});

test('label baru dirapikan dan data awal tetap', () => {
  const input = Object.freeze({ id: 'b', count: 4, label: ' Rak B ' });
  assert.deepEqual(toReport(input), { id: 'b', count: 4, label: 'Rak B' });
  assert.equal(input.label, ' Rak B ');
});
