import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';

const evidence = readFileSync(new URL('./latihan.txt', import.meta.url), 'utf8');

test("eksekusi CPU", () => {
  assert.match(evidence, /^Instruksi: CPU$/m);
});

test("contoh penyimpanan", () => {
  assert.match(evidence, /^Berkas persisten: SSD$/m);
});

test("alur thread", () => {
  assert.match(evidence, /^Alur kerja: thread$/m);
});
