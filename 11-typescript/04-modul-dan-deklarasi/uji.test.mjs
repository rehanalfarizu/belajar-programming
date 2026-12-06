import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test("Publikasikan kontrak modul lokal", () => {
  const script = fileURLToPath(new URL('./contoh.mts', import.meta.url));
  const output = execFileSync(process.execPath, [script], { encoding: 'utf8' });
  assert.deepEqual(output.trimEnd().split('\n'), ["1.5 unit", "id"]);
});
