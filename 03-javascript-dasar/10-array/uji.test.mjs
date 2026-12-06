import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sumPrices } from './latihan.mjs';

test("tiga harga termasuk nol", () => {
  assert.deepEqual(sumPrices([1500, 0, 2500]), 4000);
});

test("daftar kosong", () => {
  assert.deepEqual(sumPrices([]), 0);
});

test("satu harga", () => {
  assert.deepEqual(sumPrices([800]), 800);
});

test('array input hanya dibaca', () => {
  const prices = Object.freeze([600, 100]);
  assert.equal(sumPrices(prices), 700);
});
