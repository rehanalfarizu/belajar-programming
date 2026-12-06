import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';

const evidence = readFileSync(new URL('./latihan.txt', import.meta.url), 'utf8');

test("path dari akar", () => {
  assert.match(evidence, /^Dari akar: 02-komputer-dan-terminal\/01-file-dan-terminal\/contoh\.mjs$/m);
});

test("path dari induk", () => {
  assert.match(evidence, /^Dari folder 02-komputer-dan-terminal: 01-file-dan-terminal\/contoh\.mjs$/m);
});

test("ekstensi berkas", () => {
  assert.match(evidence, /^Ekstensi: mjs$/m);
});
