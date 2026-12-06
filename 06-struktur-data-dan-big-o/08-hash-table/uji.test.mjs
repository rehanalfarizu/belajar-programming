import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildBuckets } from './latihan.mjs';

test('tabrakan menyimpan dua kunci dan pengulangan memperbarui nilai', () => {
  const entries = Object.freeze([
    Object.freeze({ key: 1, value: 'awal' }),
    Object.freeze({ key: 4, value: 'tetangga' }),
    Object.freeze({ key: 1, value: 'baru' }),
    Object.freeze({ key: 0, value: 'nol' }),
  ]);
  assert.deepEqual(buildBuckets(entries, 3), [
    [{ key: 0, value: 'nol' }],
    [{ key: 1, value: 'baru' }, { key: 4, value: 'tetangga' }],
    [],
  ]);
});

test('bucket kosong adalah wadah terpisah', () => {
  const buckets = buildBuckets([], 2);
  assert.deepEqual(buckets, [[], []]);
  assert.notEqual(buckets[0], buckets[1]);
});

test('kapasitas satu mempertahankan semua kunci yang berbeda', () => {
  const values = [{ key: 3, value: '' }, { key: 5, value: 'akhir' }];
  assert.deepEqual(buildBuckets(values, 1), [values]);
});
