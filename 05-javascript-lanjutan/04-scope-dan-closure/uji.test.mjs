import assert from 'node:assert/strict';
import { test } from 'node:test';
import { makeCounter } from './latihan.mjs';

test('counter melanjutkan hitungan dari nilai awal', () => {
  const count = makeCounter(-2);
  assert.equal(typeof count, 'function');
  assert.equal(count(), -1);
  assert.equal(count(), 0);
});

test('dua counter menyimpan state masing-masing', () => {
  const first = makeCounter(4);
  const second = makeCounter(4);
  assert.deepEqual([first(), second(), first(), second()], [5, 5, 6, 6]);
});
