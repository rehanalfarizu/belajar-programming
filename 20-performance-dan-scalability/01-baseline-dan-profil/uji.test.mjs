import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compare, percentile } from './baseline.mjs';

test('nearest rank mengurutkan salinan dan menangani sampel kosong', () => {
  const values = [12, 1, 3, 2, 5];
  assert.equal(percentile(values, 0.5), 3);
  assert.equal(percentile(values, 0.95), 12);
  assert.deepEqual(values, [12, 1, 3, 2, 5]);
  assert.equal(percentile([], 0.95), null);
  assert.throws(() => percentile([1], 0), RangeError);
  assert.throws(() => percentile([NaN], 0.95), RangeError);
});

test('perubahan strategi mempertahankan hasil dan mengukur jumlah yang sama', () => {
  const [scan, set] = compare(500, 20, 4);
  assert.equal(scan.hits, set.hits);
  for (const result of [scan, set]) {
    assert.equal(result.samples, 4);
    assert.ok(result.p95Ms >= result.p50Ms);
  }
});
