import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const sessions = JSON.parse(readFileSync(path.join(root, '.internal/sesi.json'), 'utf8'));

export function ujiKeluaranPelajar(expectations, sessionHelp) {
  const id = process.argv[2];

  // Pemeriksaan ini membandingkan stdout pada dataset contoh. Tinjau logika dan variasi sesuai materi.
  test('kontrak keluaran dataset contoh ' + (id ?? ''), () => {
    const expected = expectations.get(id);
    assert.ok(expected, sessionHelp);
    const session = sessions.find((entry) => entry.id === id);
    assert.ok(session, 'Sesi tidak terdaftar di manifest akademi.');
    const folder = path.join(root, path.dirname(session.material));
    const program = path.join(folder, 'mandiri-saya.js');
    assert.ok(existsSync(program), 'Buat mandiri-saya.js pada folder ' + path.relative(root, folder) + '.');

    const result = spawnSync(process.execPath, [program], {
      cwd: root,
      encoding: 'utf8',
      timeout: 2000,
    });

    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stderr);
    const lines = result.stdout.replaceAll('\r\n', '\n').replace(/\n$/, '').split('\n');
    assert.deepEqual(lines, expected, 'Bandingkan baris aktual dengan kontrak latihan.');
  });
}
