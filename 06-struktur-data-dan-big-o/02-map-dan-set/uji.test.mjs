import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countCodes } from './latihan.mjs';

test('duplikat dihitung', () => {
  assert.deepEqual(countCodes(['A1', 'B2', 'A1']), new Map([['A1', 2], ['B2', 1]]));
});

test('kosong', () => {
  assert.deepEqual(countCodes([]), new Map());
});

test('peka huruf besar-kecil', () => {
  assert.deepEqual(countCodes(['x', 'X', 'x', 'x']), new Map([['x', 3], ['X', 1]]));
});

test('input dipertahankan', () => {
  const codes = Object.freeze(['B2', 'A1', 'A1']);
  assert.deepEqual(countCodes(codes), new Map([['A1', 2], ['B2', 1]]));
});
