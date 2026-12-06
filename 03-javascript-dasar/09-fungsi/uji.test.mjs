import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateArea } from './latihan.mjs';

test("luas untuk dua sisi", () => {
  assert.deepEqual(calculateArea(3, 5), 15);
});

test("sisi nol", () => {
  assert.deepEqual(calculateArea(0, 8), 0);
});

test("luas dengan ukuran lain", () => {
  assert.deepEqual(calculateArea(7, 4), 28);
});
