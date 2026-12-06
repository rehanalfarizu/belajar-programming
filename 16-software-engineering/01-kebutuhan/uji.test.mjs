import assert from 'node:assert/strict';
import { test } from 'node:test';
import { quote } from './kontrak.mjs';

test('jumlah nol ditolak, kapasitas tepat diterima, dan kapasitas terlampaui ditolak', () => {
  const seats = 3;
  const fee = 2000;
  assert.deepEqual(quote({ count: 0, seats, fee }), { accepted: false, reason: 'jumlah' });
  assert.deepEqual(quote({ count: 3, seats, fee }), { accepted: true, total: 6000 });
  assert.deepEqual(quote({ count: 4, seats, fee }), { accepted: false, reason: 'kapasitas' });
});
