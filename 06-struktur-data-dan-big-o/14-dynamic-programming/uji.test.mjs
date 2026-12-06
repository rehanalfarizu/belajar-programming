import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countPaths } from './latihan.mjs';

test('mendukung urutan kosong dan posisi satu langkah', () => {
  assert.equal(countPaths(0), 1);
  assert.equal(countPaths(1), 1);
  assert.equal(countPaths(2), 2);
});

test('menghitung masing-masing urutan tepat satu kali', () => {
  assert.equal(countPaths(3), 3);
  assert.equal(countPaths(5), 8);
  assert.equal(countPaths(10), 89);
});

test('mendukung posisi terbesar pada kontrak', () => {
  assert.equal(countPaths(40), 165580141);
});
