import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countDownSteps } from './latihan.mjs';

test('nol sudah memenuhi kondisi berhenti', () => {
  assert.equal(countDownSteps(0), 0);
});

test('angka genap mencapai nol', () => {
  assert.equal(countDownSteps(4), 2);
  assert.equal(countDownSteps(50), 25);
});

test('angka ganjil melintasi nol', () => {
  assert.equal(countDownSteps(1), 1);
  assert.equal(countDownSteps(5), 3);
});
