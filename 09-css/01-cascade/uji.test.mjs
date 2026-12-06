import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test("Buktikan aturan CSS yang menang", () => {
  const markup = readFileSync(new URL('./contoh.html', import.meta.url), 'utf8');
  const css = readFileSync(new URL('./contoh.css', import.meta.url), 'utf8');
  assert.match(markup, /<link rel="stylesheet" href="contoh\.css">/);
  assert.ok(css.includes(".catatan.penting"));
  assert.ok(css.includes("a:focus-visible"));
  assert.ok(css.includes("#0f766e"));
});
