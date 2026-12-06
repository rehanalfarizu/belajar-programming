import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('dokumen berisi tiga nilai dengan tipe dan isi yang sesuai', () => {
  const text = readFileSync(new URL('./latihan.json', import.meta.url), 'utf8');
  assert.deepEqual(JSON.parse(text), { product: 'Pensil', stock: 0, active: false });
});
