import assert from 'node:assert/strict';
import { test } from 'node:test';
import { servePickups } from './latihan.mjs';

test('melayani berdasarkan urutan datang', () => {
  const events = Object.freeze([
    Object.freeze({ type: 'arrive', id: 'A' }),
    Object.freeze({ type: 'arrive', id: 'B' }),
    Object.freeze({ type: 'serve' }),
  ]);
  assert.deepEqual(servePickups(events), { served: ['A'], waiting: ['B'] });
});

test('pelayanan kosong dilewati dan duplikat dipertahankan', () => {
  const events = [
    { type: 'serve' },
    { type: 'arrive', id: 'A' },
    { type: 'arrive', id: 'A' },
    { type: 'serve' },
    { type: 'serve' },
    { type: 'serve' },
  ];
  assert.deepEqual(servePickups(events), { served: ['A', 'A'], waiting: [] });
});

test('input kosong menghasilkan dua daftar kosong', () => {
  assert.deepEqual(servePickups([]), { served: [], waiting: [] });
});
