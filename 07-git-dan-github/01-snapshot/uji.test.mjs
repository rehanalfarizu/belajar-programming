import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test("Bedakan snapshot dan perubahan lokal", () => {
  const example = fileURLToPath(new URL('./contoh.sh', import.meta.url));
  const lines = execFileSync('bash', [example], { encoding: 'utf8' }).trimEnd().split('\n');
  assert.deepEqual(lines, [
    "MM catatan.txt",
    "1\t0\tcatatan.txt",
    "1\t0\tcatatan.txt",
  ]);
});
