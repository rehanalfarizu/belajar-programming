import assert from 'node:assert/strict';
import { test } from 'node:test';
import { firstAtLeast } from './latihan.mjs';

const tail = Object.freeze({ value: 8, next: null });
const middle = Object.freeze({ value: 5, next: tail });
const head = Object.freeze({ value: -1, next: middle });

test('mengembalikan kecocokan pertama termasuk nilai tepat ambang', () => {
  assert.equal(firstAtLeast(head, -1), -1);
  assert.equal(firstAtLeast(head, 5), 5);
  assert.equal(firstAtLeast(head, 6), 8);
});

test('mengembalikan null bila kosong atau semua entri di bawah ambang', () => {
  assert.equal(firstAtLeast(null, 0), null);
  assert.equal(firstAtLeast(head, 9), null);
});
