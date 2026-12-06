import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findSortedIndex } from './latihan.mjs';

test("target di kanan", () => {
  assert.deepEqual(findSortedIndex([1, 2, 4, 8, 12, 16, 20], 16), 5);
});

test("target pertama", () => {
  assert.deepEqual(findSortedIndex([-2, 0, 4, 8, 12], -2), 0);
});

test("target terakhir", () => {
  assert.deepEqual(findSortedIndex([2, 5, 7, 11], 11), 3);
});

test("target absen", () => {
  assert.deepEqual(findSortedIndex([1, 4, 8, 12], 5), -1);
});

test("input kosong", () => {
  assert.deepEqual(findSortedIndex([], 20), -1);
});

test('daftar terurut tetap utuh', () => {
  const items = Object.freeze([1, 5, 8, 16]);
  assert.equal(findSortedIndex(items, 8), 2);
});
