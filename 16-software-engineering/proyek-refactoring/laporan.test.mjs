import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const program = fileURLToPath(new URL('./laporan.mjs', import.meta.url));

test('format, urutan, dan keputusan stok konsisten', () => {
  const result = spawnSync(process.execPath, [program], { encoding: 'utf8', timeout: 2000 });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.stdout.trimEnd().split('\n'), [
    'Rak depan | Buku | Pesan ulang',
    'Rak depan | Pensil | Cukup',
    'Rak belakang | Kertas | Pesan ulang',
    'Rak belakang | Map | Cukup',
  ]);
});
