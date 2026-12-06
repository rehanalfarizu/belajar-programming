import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test("Buat navigasi, gambar, dan tabel data", () => {
  const markup = readFileSync(new URL('./contoh.html', import.meta.url), 'utf8');
  assert.match(markup, /href="#jadwal"/);
  assert.match(markup, /id="jadwal"/);
  assert.match(markup, /<img[^>]+src="denah.png"[^>]+alt="[^"]+"/);
  assert.match(markup, /<caption>Waktu penggunaan ruang<\/caption>/);
  assert.match(markup, /<th scope="col">Ruang<\/th>/);
  assert.match(markup, /<th scope="row">A<\/th>/);
});
