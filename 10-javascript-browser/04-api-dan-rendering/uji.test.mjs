import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

test("Lacak permintaan data dan perubahan tampilan", () => {
  const script = fileURLToPath(new URL('./contoh.mjs', import.meta.url));
  const output = execFileSync(process.execPath, [script], { encoding: 'utf8' });
  assert.deepEqual(output.trimEnd().split('\n'), ["hari=Senin+Siang", "1 kegiatan", "Jadwal tidak tersedia"]);
});
