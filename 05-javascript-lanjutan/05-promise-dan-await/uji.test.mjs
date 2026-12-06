import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkAvailability } from './latihan.mjs';

test('loader sekali dipanggil dan stok tepat batas cukup', async () => {
  let calls = 0;
  const loadStock = async () => {
    calls += 1;
    return 5;
  };
  assert.equal(await checkAvailability(loadStock, 5), true);
  assert.equal(calls, 1);
});

test('permintaan di atas stok menghasilkan false', async () => {
  assert.equal(await checkAvailability(async () => 1, 2), false);
});

test('alasan kegagalan diteruskan kepada pemanggil', async () => {
  const failure = new Error('gagal baca');
  await assert.rejects(
    checkAvailability(async () => {
      throw failure;
    }, 0),
    (error) => error === failure,
  );
});
