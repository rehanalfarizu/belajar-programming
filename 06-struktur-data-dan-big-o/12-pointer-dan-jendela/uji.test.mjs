import assert from 'node:assert/strict';
import { test } from 'node:test';
import { maxWindowTotal } from './latihan.mjs';

test('membandingkan jendela yang bersebelahan', () => {
  assert.equal(maxWindowTotal(Object.freeze([4, -5, 7, 8, -1]), 2), 15);
  assert.equal(maxWindowTotal([1, 8, 5], 3), 14);
});

test('semua angka negatif tetap menghasilkan maksimum yang sah', () => {
  assert.equal(maxWindowTotal([-8, -6, -3], 2), -9);
  assert.equal(maxWindowTotal([-7, -3, -9], 1), -3);
});

test('ukuran yang tidak memiliki jendela menghasilkan null', () => {
  assert.equal(maxWindowTotal([], 1), null);
  assert.equal(maxWindowTotal([1], 2), null);
  assert.equal(maxWindowTotal([1], 0), null);
});
