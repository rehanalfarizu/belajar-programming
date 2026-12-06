import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test("Gunakan delegasi event pada daftar dinamis", () => {
  const script = fileURLToPath(new URL('./contoh.mjs', import.meta.url));
  const output = execFileSync(process.execPath, [script], { encoding: 'utf8' });
  assert.deepEqual(output.trimEnd().split('\n'), ["[{\"id\":\"a\",\"active\":false},{\"id\":\"b\",\"active\":true}]"]);
});
