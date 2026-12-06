import assert from 'node:assert/strict';
import { test } from 'node:test';
import { needsRestock } from './latihan.mjs';

test("stok di bawah batas", () => {
  assert.deepEqual(needsRestock(3, 4), true);
});

test("tepat di batas", () => {
  assert.deepEqual(needsRestock(4, 4), false);
});

test("minimum nol", () => {
  assert.deepEqual(needsRestock(0, 0), false);
});
