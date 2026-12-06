import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test("Sesuaikan layout dengan ruang", () => {
  const markup = readFileSync(new URL('./contoh.html', import.meta.url), 'utf8');
  const css = readFileSync(new URL('./contoh.css', import.meta.url), 'utf8');
  assert.match(markup, /<link rel="stylesheet" href="contoh\.css">/);
  assert.ok(css.includes("max-width: 65ch"));
  assert.ok(css.includes("overflow-wrap: anywhere"));
  assert.ok(css.includes("@media (min-width: 44rem)"));
});
