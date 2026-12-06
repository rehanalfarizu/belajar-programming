import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hasKey } from './latihan.mjs';

const leaf = (key) => Object.freeze({ key, left: null, right: null });
const root = Object.freeze({
  key: 5,
  left: Object.freeze({ key: 2, left: null, right: leaf(4) }),
  right: leaf(8),
});

test('menemukan akar dan kunci di masing-masing subpohon', () => {
  assert.equal(hasKey(root, 5), true);
  assert.equal(hasKey(root, 4), true);
  assert.equal(hasKey(root, 8), true);
});

test('menangani target absen dan akar kosong', () => {
  assert.equal(hasKey(root, 3), false);
  assert.equal(hasKey(root, 9), false);
  assert.equal(hasKey(null, 0), false);
});
