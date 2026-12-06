import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test("Buat fokus dan gerak yang dapat dikendalikan", () => {
  const markup = readFileSync(new URL('./contoh.html', import.meta.url), 'utf8');
  const css = readFileSync(new URL('./contoh.css', import.meta.url), 'utf8');
  assert.match(markup, /<link rel="stylesheet" href="contoh\.css">/);
  assert.ok(css.includes(":focus-visible"));
  assert.ok(css.includes("@keyframes tampil"));
  assert.ok(css.includes("@media (prefers-reduced-motion: reduce)"));
  assert.ok(css.includes("animation: none"));
});
