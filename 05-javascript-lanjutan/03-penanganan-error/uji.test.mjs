import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readStock } from './latihan.mjs';

test('stok nol sah dan angka positif dipertahankan', () => {
  assert.equal(readStock('{"stock":0}'), 0);
  assert.equal(readStock('{"stock":12}'), 12);
});

test('JSON rusak mendapat SyntaxError khusus', () => {
  assert.throws(() => readStock('{'), {
    name: 'SyntaxError', message: 'JSON stok tidak valid',
  });
});

test('data salah bentuk atau rentang mendapat RangeError', () => {
  for (const input of ['{}', 'null', '[]', '{"stock":"3"}', '{"stock":-1}',
    '{"stock":0.5}', '{"stock":9007199254740992}', '{"stock":1e400}']) {
    assert.throws(() => readStock(input), {
      name: 'RangeError', message: 'Stok harus bilangan bulat nonnegatif',
    });
  }
});
