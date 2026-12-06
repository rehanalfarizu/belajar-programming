import assert from 'node:assert/strict';
import { test } from 'node:test';
import { perluBatasiLogin } from './batas-login.mjs';

test('angka di bawah kedua ambang dapat lanjut ke verifikasi', () => {
  assert.equal(perluBatasiLogin({ gagalAkun: 2, gagalSumber: 5 }), false);
});

test('ambang akun membatasi percobaan walaupun sumber di bawah ambang', () => {
  assert.equal(perluBatasiLogin({ gagalAkun: 3, gagalSumber: 5 }), true);
});

test('ambang sumber membatasi percobaan walaupun akun di bawah ambang', () => {
  assert.equal(perluBatasiLogin({ gagalAkun: 0, gagalSumber: 6 }), true);
});

test('hitungan yang hilang, negatif, atau bukan bilangan bulat ditolak', () => {
  assert.throws(() => perluBatasiLogin({ gagalAkun: 0 }), RangeError);
  assert.throws(() => perluBatasiLogin({ gagalAkun: -1, gagalSumber: 0 }), RangeError);
  assert.throws(() => perluBatasiLogin({ gagalAkun: 0, gagalSumber: '6' }), RangeError);
});
