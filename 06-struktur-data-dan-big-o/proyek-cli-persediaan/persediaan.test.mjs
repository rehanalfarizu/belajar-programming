import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./persediaan.mjs', import.meta.url));
const sample = fileURLToPath(new URL('./contoh.json', import.meta.url));

function cli(...args) {
  const result = spawnSync(process.execPath, [script, ...args], { encoding: 'utf8', timeout: 2000 });
  assert.ifError(result.error);
  return { status: result.status, stdout: result.stdout, stderr: result.stderr };
}

function checkFailure(result, status, message) {
  assert.deepEqual(result, { status, stdout: '', stderr: message + '\n' });
}

test('stok nol sah dan path dengan spasi terbaca', () => {
  const dir = mkdtempSync(join(tmpdir(), 'akademi-cli-'));
  try {
    const file = join(dir, 'data toko.json');
    const item = { code: 'A03', name: 'Stok kosong', stock: 0 };
    writeFileSync(file, JSON.stringify([item]));
    const result = cli(file, item.code);

    assert.equal(result.status, 0);
    assert.equal(result.stderr, '');
    assert.deepEqual(JSON.parse(result.stdout), item);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('kode absen dilaporkan terpisah', () => {
  checkFailure(cli(sample, 'a01'), 3, 'Kode barang tidak ditemukan');
});

test('argumen kurang, berlebih, dan kode kosong ditolak', () => {
  for (const args of [[sample], [sample, 'A01', 'lebih'], [sample, ' ']]) {
    checkFailure(cli(...args), 2, 'Gunakan path berkas dan kode barang');
  }
});

test('JSON rusak, data salah tipe dan kode ganda ditolak', () => {
  const dir = mkdtempSync(join(tmpdir(), 'akademi-cli-'));
  try {
    const file = join(dir, 'masukan.json');
    const row = { code: 'A01', name: 'Buku', stock: 2 };
    for (const contents of [
      '{',
      JSON.stringify([row, { ...row, code: 'B02', stock: '3' }]),
      JSON.stringify([row, row]),
      '{}',
    ]) {
      writeFileSync(file, contents);
      checkFailure(cli(file, 'A01'), 1, 'Data inventaris tidak valid');
    }

    writeFileSync(file, '[]');
    checkFailure(cli(file, 'A01'), 3, 'Kode barang tidak ditemukan');
    checkFailure(cli(join(dir, 'absen.json'), 'A01'), 1, 'Data inventaris tidak valid');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
