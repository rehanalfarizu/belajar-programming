import assert from 'node:assert/strict';
import { test } from 'node:test';
import { StockCounter } from './latihan.mjs';

test('state per instance dan batas nol dipertahankan', () => {
  const first = new StockCounter(2);
  const second = new StockCounter(0);
  assert.equal(first.remaining, 2);
  assert.equal(second.take(), false);
  assert.equal(first.take(), true);
  assert.equal(first.take(), true);
  assert.equal(first.take(), false);
  assert.equal(first.remaining, 0);
  assert.equal(second.remaining, 0);
});
