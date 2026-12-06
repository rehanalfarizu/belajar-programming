import { equal } from 'node:assert/strict';
import { test } from 'node:test';
import { remaining } from './contoh.mjs';

const cases = [
  ['normal', 4, 1, 3],
  ['penuh', 4, 4, 0],
  ['nol sah', 0, 0, 0],
  ['melebihi batas', 4, 5, null],
  ['negatif', 4, -1, null],
  ['string angka', '4', 2, null],
  ['pecahan', 4, 0.5, null],
];

for (const [name, capacity, reserved, expected] of cases) {
  test(name, () => equal(remaining(capacity, reserved), expected));
}
