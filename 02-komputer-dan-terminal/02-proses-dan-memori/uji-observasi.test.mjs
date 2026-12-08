import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const program = fileURLToPath(new URL('./lihat-proses-saya.js', import.meta.url));

test('catatan proses mencetak label, PID, RSS, dan heap V8', () => {
  assert.ok(existsSync(program), 'Buat lihat-proses-saya.js sesuai panduan 02.02.');

  const result = spawnSync(process.execPath, [program], {
    encoding: 'utf8',
    timeout: 2000,
  });

  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);

  const lines = result.stdout.replaceAll('\r\n', '\n').replace(/\n$/, '').split('\n');
  assert.equal(lines.length, 4, 'Keluaran harus terdiri dari empat baris.');
  assert.equal(lines[0], 'Nomor proses');
  for (const [index, label] of ['PID', 'RSS', 'heap V8'].entries()) {
    assert.match(lines[index + 1], /^[1-9]\d*$/, label + ' harus bilangan bulat positif.');
  }
});
