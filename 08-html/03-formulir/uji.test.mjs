import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test("Hubungkan label dan masukan pengguna", () => {
  const markup = readFileSync(new URL('./contoh.html', import.meta.url), 'utf8');
  assert.match(markup, /<form method="get" action="contoh.html">/);
  assert.match(markup, /<label for="ruang">Ruang<\/label>/);
  assert.match(markup, /<select name="ruang" id="ruang" required>/);
  assert.match(markup, /<label for="kursi">Jumlah kursi/);
  assert.match(markup, /<input name="kursi" id="kursi" type="number" min="1" max="4" required>/);
  assert.match(markup, /<button type="submit">/);
});
