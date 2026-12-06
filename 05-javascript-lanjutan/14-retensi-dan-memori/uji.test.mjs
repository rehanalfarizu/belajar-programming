import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHistory } from './latihan.mjs';

test('riwayat mengambil entri terbaru dengan urutan dan duplikatnya', () => {
  const history = createHistory(2);
  history.record('A');
  history.record('B');
  history.record('B');
  assert.deepEqual(history.snapshot(), ['B', 'B']);
  history.record('C');
  assert.deepEqual(history.snapshot(), ['B', 'C']);
});

test('perubahan salinan dan riwayat lain tidak memengaruhi data awal', () => {
  const first = createHistory(2);
  const second = createHistory(2);
  first.record('A');
  first.snapshot().push('tambahan');
  second.record('B');
  assert.deepEqual(first.snapshot(), ['A']);
  assert.deepEqual(second.snapshot(), ['B']);
});

test('batas nol menerima pencatatan dan mempertahankan riwayat kosong', () => {
  const history = createHistory(0);
  assert.deepEqual(history.snapshot(), []);
  history.record('A');
  assert.deepEqual(history.snapshot(), []);
});
