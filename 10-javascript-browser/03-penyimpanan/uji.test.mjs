import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test("Pertahankan state dengan storage", () => {
  const script = fileURLToPath(new URL('./contoh.mjs', import.meta.url));
  const output = execFileSync(process.execPath, [script], { encoding: 'utf8' });
  assert.deepEqual(output.trimEnd().split('\n'), ["Awal: kosong", "Simpan: A", "Rusak: kosong"]);
});
