import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test("Selesaikan konflik cabang", () => {
  const example = fileURLToPath(new URL('./contoh.sh', import.meta.url));
  const lines = execFileSync('bash', [example], { encoding: 'utf8' }).trimEnd().split('\n');
  assert.deepEqual(lines, [
    "UU catatan.txt",
    "Waktu: 08.30",
    "2 induk",
  ]);
});
