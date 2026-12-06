import assert from 'node:assert/strict';
import { test } from 'node:test';
import { removeMinimum } from './latihan.mjs';

test('memilih anak yang lebih kecil dan mempertahankan semua sisa nilai', () => {
  const heap = [1, 4, 2, 7, 5, 3];
  assert.equal(removeMinimum(heap), 1);
  assert.deepEqual([...heap].sort((a, b) => a - b), [2, 3, 4, 5, 7]);
  for (let i = 1; i < heap.length; i += 1) {
    assert.ok(heap[Math.floor((i - 1) / 2)] <= heap[i]);
  }
});

test('mendukung satu anak, duplikat, dan heap kosong', () => {
  const heap = [1, 1, 3];
  assert.equal(removeMinimum(heap), 1);
  assert.deepEqual(heap, [1, 3]);
  assert.equal(removeMinimum(heap), 1);
  assert.deepEqual(heap, [3]);
  assert.equal(removeMinimum(heap), 3);
  assert.deepEqual(heap, []);
  assert.equal(removeMinimum(heap), undefined);
});
