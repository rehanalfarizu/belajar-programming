import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countAtLeast } from './latihan.mjs';

test("batas termasuk", () => {
  assert.deepEqual(countAtLeast([3, 2, 7], 3), 2);
});

test("kosong", () => {
  assert.deepEqual(countAtLeast([], 3), 0);
});

test("duplikat dan negatif", () => {
  assert.deepEqual(countAtLeast([-1, -2, -2], -2), 3);
});
