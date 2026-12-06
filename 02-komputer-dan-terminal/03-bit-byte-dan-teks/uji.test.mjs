import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';

const evidence = readFileSync(new URL('./latihan.txt', import.meta.url), 'utf8');

test("posisi biner", () => {
  assert.match(evidence, /^Biner 22: 10110$/m);
});

test("satuan penyimpanan", () => {
  assert.match(evidence, /^Bit per byte: 8$/m);
});

test("panjang UTF-8", () => {
  assert.match(evidence, /^Byte A\-é: 3$/m);
});
