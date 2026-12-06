import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseQuantity } from './latihan.mts';

test('nol, stok positif, dan batas bilangan aman diterima', () => {
  assert.equal(parseQuantity(0), 0);
  assert.equal(parseQuantity(5), 5);
  assert.equal(parseQuantity(Number.MAX_SAFE_INTEGER), Number.MAX_SAFE_INTEGER);
});

test('tipe dan angka di luar kontrak ditolak', () => {
  for (const input of ['5', -1, 1.5, Infinity, NaN, 2 ** 53, null, {}, []]) {
    assert.equal(parseQuantity(input), null);
  }
});
