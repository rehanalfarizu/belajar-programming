import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const work = fileURLToPath(new URL('./papan-saya/', import.meta.url));
const program = path.join(work, 'siap.js');
const labels = [
  ['label-ok.txt', 2, 'OK'],
  ['label-lampau.txt', 5, 'Aéé'],
  ['label-kosong.txt', 0, ''],
  ['label-tepat.txt', 4],
];

test('program papan mencetak judul dan PID dari dua folder kerja', () => {
  assert.ok(existsSync(program), 'Buat papan-saya/siap.js sesuai Final Project.');
  for (const folder of [root, work]) {
    const result = spawnSync(process.execPath, [path.relative(folder, program)], {
      cwd: folder,
      encoding: 'utf8',
      timeout: 2000,
    });

    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stderr);
    const lines = result.stdout.replaceAll('\r\n', '\n').replace(/\n$/, '').split('\n');
    assert.deepEqual(lines, ['Papan informasi siap.', String(result.pid)], folder);
  }
});

test('berkas label mencakup ukuran normal, batas, melampaui, dan kosong', () => {
  for (const [name, expected, expectedText] of labels) {
    const file = path.join(work, name);
    assert.ok(existsSync(file), 'Buat papan-saya/' + name);
    const bytes = readFileSync(file);
    assert.equal(bytes.length, expected, name + ' memiliki jumlah byte berbeda.');
    const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
    if (expectedText !== undefined) {
      assert.equal(text, expectedText, name + ' memiliki isi yang berbeda dari data contoh.');
    }
    assert.ok(!/[\r\n]/.test(text), name + ' harus memakai label tanpa newline.');
    if (expected > 0) {
      assert.ok(text.trim().length > 0, name + ' harus berisi teks label.');
    }
  }
});

test('panduan pengerjaan tersedia untuk diperiksa oleh pembaca', () => {
  const file = path.join(work, 'CARA-UJI.md');
  assert.ok(existsSync(file), 'Tulis papan-saya/CARA-UJI.md.');
  assert.ok(readFileSync(file, 'utf8').trim(), 'Isi panduan dengan bukti pengujian.');
});
