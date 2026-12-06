import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const program = fileURLToPath(new URL('./latihan.mjs', import.meta.url));

function readOutput() {
  const result = spawnSync(process.execPath, [program], {
    encoding: 'utf8',
    timeout: 2000
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.trimEnd().split('\n');
}

test("tipe dan ketiadaan dalam urutan yang diminta", () => {
  assert.deepEqual(readOutput(), ["string", "number", "boolean", "null", "undefined"]);
});
