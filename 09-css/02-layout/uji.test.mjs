import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test("Ubah ukuran dan posisi kotak", () => {
  const markup = readFileSync(new URL('./contoh.html', import.meta.url), 'utf8');
  const css = readFileSync(new URL('./contoh.css', import.meta.url), 'utf8');
  assert.match(markup, /<link rel="stylesheet" href="contoh\.css">/);
  assert.ok(css.includes("display: flex"));
  assert.ok(css.includes("display: grid"));
  assert.ok(css.includes("box-sizing: border-box"));
});
