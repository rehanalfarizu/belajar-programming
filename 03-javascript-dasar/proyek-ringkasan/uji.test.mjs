import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sumExpenses, gradeLabel, lowStockCodes } from './latihan.mjs';

test('menjumlahkan hanya kategori yang sama persis', () => {
  const records = Object.freeze([
    Object.freeze({ category: 'alat', amount: 500 }),
    Object.freeze({ category: 'makan', amount: 1000 }),
    Object.freeze({ category: 'alat', amount: 250 }),
    Object.freeze({ category: 'Alat', amount: 150 }),
  ]);
  assert.equal(sumExpenses(records, 'alat'), 750);
  assert.equal(sumExpenses(records, 'lain'), 0);
  assert.equal(sumExpenses([], 'alat'), 0);
});

test('membedakan label tepat di kedua batas', () => {
  assert.equal(gradeLabel(0), 'Ulang');
  assert.equal(gradeLabel(59), 'Ulang');
  assert.equal(gradeLabel(60), 'Remedial');
  assert.equal(gradeLabel(74), 'Remedial');
  assert.equal(gradeLabel(75), 'Tuntas');
  assert.equal(gradeLabel(100), 'Tuntas');
});

test('mempertahankan urutan, duplikat, dan stok tepat batas', () => {
  const items = Object.freeze([
    Object.freeze({ code: 'B', stock: 0 }),
    Object.freeze({ code: 'A', stock: 2 }),
    Object.freeze({ code: 'B', stock: 1 }),
  ]);
  assert.deepEqual(lowStockCodes(items, 2), ['B', 'B']);
  assert.deepEqual(lowStockCodes(items, 0), []);
  assert.deepEqual(lowStockCodes([], 2), []);
});
