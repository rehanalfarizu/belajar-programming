import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatStock } from './latihan.mjs';

test('satuan rapi dan angka tetap punya dua desimal', () => {
  assert.equal(formatStock(' KG ', 2.5), '2.50 kg');
  assert.equal(formatStock('  mL\t', 14.12), '14.12 ml');
});

test('stok nol dan nilai batas tetap ditampilkan', () => {
  assert.equal(formatStock('L', 0), '0.00 l');
  assert.equal(formatStock('G', 1000), '1000.00 g');
});
