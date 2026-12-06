import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';

const evidence = readFileSync(new URL('./latihan.txt', import.meta.url), 'utf8');

test("pelaksana instruksi", () => {
  assert.match(evidence, /^Pelaksana instruksi: CPU$/m);
});

test("memori kerja", () => {
  assert.match(evidence, /^Ruang kerja sementara: RAM$/m);
});

test("penyimpanan", () => {
  assert.match(evidence, /^Penyimpanan persisten: SSD$/m);
});
