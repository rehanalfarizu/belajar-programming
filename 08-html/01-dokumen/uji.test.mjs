import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test("Bangun dokumen HTML dengan struktur dan metadata", () => {
  const markup = readFileSync(new URL('./contoh.html', import.meta.url), 'utf8');
  assert.match(markup, /^<!doctype html>/);
  assert.match(markup, /<html lang="id">/);
  assert.match(markup, /<title>Ruang Baca Bersama<\/title>/);
  assert.match(markup, /<meta name="description" content="[^"]+"/);
  assert.match(markup, /<main>\s*<section>\s*<h2>Jam buka<\/h2>/);
});
