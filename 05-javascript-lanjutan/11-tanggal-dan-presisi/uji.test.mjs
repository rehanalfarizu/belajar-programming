import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addUtcDays } from './latihan.mjs';

test("batas tahun", () => {
  assert.deepEqual(addUtcDays("2026-12-31T00:00:00.000Z", 1), "2027-01-01T00:00:00.000Z");
});

test("tahun kabisat", () => {
  assert.deepEqual(addUtcDays("2024-02-28T12:00:00.000Z", 1), "2024-02-29T12:00:00.000Z");
});

test("nol hari", () => {
  assert.deepEqual(addUtcDays("2025-06-30T18:45:00.000Z", 0), "2025-06-30T18:45:00.000Z");
});
