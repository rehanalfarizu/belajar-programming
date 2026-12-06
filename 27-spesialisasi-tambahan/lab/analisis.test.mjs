import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assess } from './analisis.mjs';

test('prioritas, tie-break dan validasi keputusan eksplisit', () => {
  assert.deepEqual(assess([
    { name: 'B', scores: [2, 1, 1] }, { name: 'A', scores: [2, 1, 1] }, { name: 'C', scores: [0, 2, 1] },
  ]), [{ name: 'A', score: 9 }, { name: 'B', score: 9 }, { name: 'C', score: 4 }]);
  assert.throws(() => assess([{ name: 'X', scores: [9, 0, 1] }]), TypeError);
});
