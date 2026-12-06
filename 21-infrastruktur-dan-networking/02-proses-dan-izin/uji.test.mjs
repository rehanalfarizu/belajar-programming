import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('ringkas.sh', import.meta.url));

test('standar aliran, path berspasi, dan izin fixture', () => {
  const dir = mkdtempSync(join(tmpdir(), 'akademi-shell-'));
  try {
    const input = join(dir, 'catatan uji.txt');
    writeFileSync(input, 'READY\nERROR\nREADY\nlain\n', { mode: 0o600 });
    assert.equal(statSync(input).mode & 0o777, 0o600);
    const result = spawnSync('bash', [script, input], { encoding: 'utf8', timeout: 5_000 });
    assert.equal(result.status, 0);
    assert.equal(result.stdout, 'READY=2 ERROR=1\n');
    assert.equal(result.stderr, '');
    assert.equal(spawnSync('bash', [script], { timeout: 5_000 }).status, 2);
    const missing = spawnSync('bash', [script, join(dir, 'absen')], { encoding: 'utf8', timeout: 5_000 });
    assert.equal(missing.status, 3);
    assert.equal(missing.stdout, '');
    assert.match(missing.stderr, /tidak tersedia/);
  } finally {
    rmSync(dir, { recursive: true });
  }
});

test('pipefail membawa kegagalan producer ketika consumer sukses', () => {
  const without = spawnSync('bash', ['-c', 'false | cat'], { timeout: 5_000 });
  const withPipefail = spawnSync('bash', ['-o', 'pipefail', '-c', 'false | cat'], { timeout: 5_000 });
  assert.equal(without.status, 0);
  assert.equal(withPipefail.status, 1);
});
