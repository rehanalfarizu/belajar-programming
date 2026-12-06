import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fitMostWithinLimit } from './latihan.mjs';

test('memilih beberapa tugas pendek daripada satu tugas panjang', () => {
  const tasks = Object.freeze([8, 2, 3, 1]);
  assert.equal(fitMostWithinLimit(tasks, 6), 3);
  assert.deepEqual([...tasks], [8, 2, 3, 1]);
});

test('membedakan urutan angka dan mengizinkan durasi berulang', () => {
  assert.equal(fitMostWithinLimit([10, 2, 2, 3], 7), 3);
});

test('batas nol, input kosong, dan slot tepat batas', () => {
  assert.equal(fitMostWithinLimit([], 10), 0);
  assert.equal(fitMostWithinLimit([1, 2], 0), 0);
  assert.equal(fitMostWithinLimit([3, 1], 4), 2);
});
