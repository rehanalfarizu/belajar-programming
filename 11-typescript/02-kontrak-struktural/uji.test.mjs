import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test("Bentuk kontrak object yang dapat dipersempit", () => {
  const script = fileURLToPath(new URL('./contoh.mts', import.meta.url));
  const output = execFileSync(process.execPath, [script], { encoding: 'utf8' });
  assert.deepEqual(output.trimEnd().split('\n'), ["Diskusi · belum ada ruang", "Antrean 2"]);
});
