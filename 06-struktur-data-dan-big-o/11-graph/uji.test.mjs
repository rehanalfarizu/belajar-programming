import assert from 'node:assert/strict';
import { test } from 'node:test';
import { shortestHops } from './latihan.mjs';

const links = new Map([
  ['A', Object.freeze(['B', 'C'])],
  ['B', Object.freeze(['A', 'D'])],
  ['C', Object.freeze(['F'])],
  ['D', Object.freeze(['C', 'F'])],
  ['F', Object.freeze([])],
  ['Z', Object.freeze([])],
]);

test('memilih jalur lebih pendek walaupun dijumpai melalui cabang kedua', { timeout: 1000 }, () => {
  assert.equal(shortestHops(links, 'A', 'F'), 2);
  assert.equal(shortestHops(links, 'A', 'D'), 2);
  assert.deepEqual([...links.keys()], ['A', 'B', 'C', 'D', 'F', 'Z']);
});

test('menangani siklus serta simpul yang terisolasi', { timeout: 1000 }, () => {
  assert.equal(shortestHops(links, 'A', 'Z'), -1);
  assert.equal(shortestHops(links, 'A', 'A'), 0);
});
