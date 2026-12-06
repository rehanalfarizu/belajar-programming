import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countUniquePairs } from './latihan.mjs';

test("ukuran empat", () => {
  assert.deepEqual(countUniquePairs(4), 6);
});

test("ukuran satu", () => {
  assert.deepEqual(countUniquePairs(1), 0);
});

test("ukuran nol", () => {
  assert.deepEqual(countUniquePairs(0), 0);
});

test("ukuran sepuluh", () => {
  assert.deepEqual(countUniquePairs(10), 45);
});
