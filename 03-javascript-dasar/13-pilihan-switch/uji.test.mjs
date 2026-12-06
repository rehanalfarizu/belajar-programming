import assert from 'node:assert/strict';
import { test } from 'node:test';
import { deliveryLabel } from './latihan.mjs';

test("pengambilan", () => {
  assert.deepEqual(deliveryLabel("pickup"), "Ambil");
});

test("kurir", () => {
  assert.deepEqual(deliveryLabel("courier"), "Kirim");
});

test("label default", () => {
  assert.deepEqual(deliveryLabel("Pickup"), "Tidak dikenal");
});

test("kode kosong", () => {
  assert.deepEqual(deliveryLabel(""), "Tidak dikenal");
});
