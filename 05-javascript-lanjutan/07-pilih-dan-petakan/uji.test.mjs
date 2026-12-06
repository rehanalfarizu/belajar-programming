import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inStockNames } from './latihan.mjs';

test('hanya stok positif dipilih dan input tetap', () => {
  const items = Object.freeze([
    Object.freeze({ name: 'Map', stock: 2 }),
    Object.freeze({ name: 'Pensil', stock: 0 }),
    Object.freeze({ name: 'Buku', stock: 4 }),
    Object.freeze({ name: 'Map', stock: 1 }),
  ]);
  assert.deepEqual(inStockNames(items), ['Map', 'Buku', 'Map']);
});

test('tanpa pilihan menghasilkan array kosong', () => {
  assert.deepEqual(inStockNames([]), []);
  assert.deepEqual(inStockNames([{ name: 'Kertas', stock: 0 }]), []);
});
