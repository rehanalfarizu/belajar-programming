import assert from 'node:assert/strict';
import { test } from 'node:test';
import { withStock } from './latihan.mjs';

test('mengganti stok tanpa mengubah input', () => {
  const item = Object.freeze({ name: 'Buku', stock: 5, code: 'A01' });
  const changed = withStock(item, 0);
  assert.deepEqual(changed, { name: 'Buku', stock: 0, code: 'A01' });
  assert.notEqual(changed, item);
  assert.equal(item.stock, 5);
});

test('tetap membuat object baru ketika stok sama', () => {
  const item = { name: 'Map', stock: 7 };
  assert.notEqual(withStock(item, 7), item);
  assert.deepEqual(withStock(item, 7), item);
});
