import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sumByCategory } from './latihan.mjs';

test("jumlah dua kecocokan", () => {
  assert.deepEqual(sumByCategory([{"category": "buku", "amount": 2000}, {"category": "alat", "amount": 500}, {"category": "buku", "amount": 3500}], "buku"), 5500);
});

test("tidak menemukan kecocokan", () => {
  assert.deepEqual(sumByCategory([{"category": "Buku", "amount": 8500}], "buku"), 0);
});

test("daftar kosong", () => {
  assert.deepEqual(sumByCategory([], "alat"), 0);
});

test("data dengan nominal nol", () => {
  assert.deepEqual(sumByCategory([{"category": "alat", "amount": 0}, {"category": "alat", "amount": 800}], "alat"), 800);
});

test('entri input hanya dibaca', () => {
  const entries = Object.freeze([Object.freeze({ category: 'alat', amount: 100 })]);
  assert.equal(sumByCategory(entries, 'alat'), 100);
});
