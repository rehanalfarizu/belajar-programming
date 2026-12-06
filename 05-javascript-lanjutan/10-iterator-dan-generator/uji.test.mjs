import assert from 'node:assert/strict';
import { test } from 'node:test';
import { positiveValues } from './latihan.mjs';

test('yield satu per satu dan tandai selesai', () => {
  const iterator = positiveValues(Object.freeze([-1, 2, 0, 3, 3]));
  assert.deepEqual(iterator.next(), { value: 2, done: false });
  assert.deepEqual(iterator.next(), { value: 3, done: false });
  assert.deepEqual(iterator.next(), { value: 3, done: false });
  assert.deepEqual(iterator.next(), { value: undefined, done: true });
});

test('tidak menghasilkan nilai untuk input kosong atau nonpositif', () => {
  assert.deepEqual([...positiveValues([])], []);
  assert.deepEqual([...positiveValues([0, -1])], []);
});
