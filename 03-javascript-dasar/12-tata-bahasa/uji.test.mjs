import assert from 'node:assert/strict';
import { test } from 'node:test';
import { estimateTotal } from './latihan.mjs';

test('biaya kemasan dikenakan tiap unit', () => {
  assert.equal(estimateTotal(1200, 3, 300), 4500);
});

test('tidak ada unit berarti tidak ada biaya', () => {
  assert.equal(estimateTotal(1200, 0, 300), 0);
});

test('biaya kemasan nol', () => {
  assert.equal(estimateTotal(1400, 4, 0), 5600);
});
