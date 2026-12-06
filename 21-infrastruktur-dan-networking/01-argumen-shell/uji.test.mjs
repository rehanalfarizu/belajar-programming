import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./latihan.sh', import.meta.url));

function run(args) {
  const result = spawnSync('bash', [script, ...args], { encoding: 'utf8', timeout: 2000 });
  assert.ifError(result.error);
  return { status: result.status, stdout: result.stdout, stderr: result.stderr };
}

test('berkas dengan spasi diterima sebagai satu argumen', () => {
  const dir = mkdtempSync(join(tmpdir(), 'akademi-bash-'));
  try {
    const file = join(dir, 'laporan toko.txt');
    writeFileSync(file, 'data fiktif\n');
    assert.deepEqual(run([file]), { status: 0, stdout: 'Berkas: ' + file + '\n', stderr: '' });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('bukan berkas reguler dikirim ke stderr', () => {
  assert.deepEqual(run([tmpdir()]), { status: 1, stdout: '', stderr: 'Berkas tidak ditemukan\n' });
});

test('nol atau dua argumen ditolak', () => {
  for (const args of [[], ['a', 'b']]) {
    assert.deepEqual(run(args), { status: 2, stdout: '', stderr: 'Gunakan satu path berkas\n' });
  }
});
