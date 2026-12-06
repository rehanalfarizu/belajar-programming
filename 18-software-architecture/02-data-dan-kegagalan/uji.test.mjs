import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createProjection } from './proyeksi.mjs';

test('menolak event terlambat dan pemrosesan ulang yang sama', () => {
  const p = createProjection();
  const current = { room: 'A', version: 2, reserved: 1 };
  assert.equal(p.read('A'), null);
  assert.equal(p.consume(current), true);
  assert.equal(p.consume({ room: 'A', version: 1, reserved: 0 }), false);
  assert.equal(p.consume(current), false);
  assert.equal(p.read('A'), 1);
});

test('version dibandingkan per ruang dan nol adalah status sah', () => {
  const p = createProjection();
  p.consume({ room: 'A', version: 8, reserved: 3 });
  assert.equal(p.consume({ room: 'B', version: 1, reserved: 0 }), true);
  assert.equal(p.read('B'), 0);
});
