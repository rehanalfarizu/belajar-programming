import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateLineTotal } from './latihan.mjs';

test("dua unit barang", () => {
  assert.deepEqual(calculateLineTotal({"unitPrice": 3200, "quantity": 2}), 6400);
});

test("jumlah kosong", () => {
  assert.deepEqual(calculateLineTotal({"unitPrice": 400, "quantity": 0}), 0);
});

test("harga nol", () => {
  assert.deepEqual(calculateLineTotal({"unitPrice": 0, "quantity": 3}), 0);
});

test('properti input hanya dibaca', () => {
  const item = Object.freeze({ unitPrice: 500, quantity: 2 });
  assert.equal(calculateLineTotal(item), 1000);
});
