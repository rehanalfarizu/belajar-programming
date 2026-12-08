import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const program = fileURLToPath(new URL('./mandiri-saya.js', import.meta.url));

test('keluaran dataset contoh rekap kursi, termasuk sisa nol', () => {
  assert.ok(existsSync(program), 'Buat mandiri-saya.js sesuai panduan praktikum 03.03.');

  const result = spawnSync(process.execPath, [program], {
    encoding: 'utf8',
    timeout: 2000,
  });

  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout.replaceAll('\r\n', '\n'), 'Pagi\n6\n4\nSore\n2\n0\n');
});
