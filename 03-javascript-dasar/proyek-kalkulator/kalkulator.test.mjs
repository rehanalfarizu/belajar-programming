import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculate } from './kalkulator.mjs';

test('tambah dengan nol', () => assert.equal(calculate('tambah', 0, 7), 7));
test('kurang dengan hasil negatif', () => assert.equal(calculate('kurang', 2, 5), -3));
test('kali dengan operand negatif', () => assert.equal(calculate('kali', -3, 4), -12));
test('bagi dengan hasil pecahan', () => assert.equal(calculate('bagi', 5, 2), 2.5));
test('bagi dengan nol', () => assert.equal(calculate('bagi', 5, 0), null));
test('operasi tanpa definisi', () => assert.equal(calculate('pangkat', 2, 4), null));
