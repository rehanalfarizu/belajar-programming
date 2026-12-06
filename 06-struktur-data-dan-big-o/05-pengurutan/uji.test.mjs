import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sortPricesDescending } from './latihan.mjs';

test('membandingkan angka dan mempertahankan duplikat', () => {
  assert.deepEqual(sortPricesDescending([10, 2, 0, 10, 1]), [10, 10, 2, 1, 0]);
});

test('mengurutkan salinan dan mempertahankan input', () => {
  const prices = Object.freeze([0, 1, 20]);
  const result = sortPricesDescending(prices);
  assert.deepEqual(result, [20, 1, 0]);
  assert.notEqual(result, prices);
  assert.deepEqual(prices, [0, 1, 20]);
});

test('menangani array kosong dan satu nilai', () => {
  const empty = [];
  const result = sortPricesDescending(empty);
  assert.notEqual(result, empty);
  assert.deepEqual(result, []);
  assert.deepEqual(sortPricesDescending([3]), [3]);
});
