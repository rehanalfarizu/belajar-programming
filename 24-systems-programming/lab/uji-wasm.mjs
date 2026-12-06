import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const input = process.argv[2];
if (!input) throw new Error('Berikan path file .wasm hasil Cargo.');
const { instance } = await WebAssembly.instantiate(await readFile(input));
const scale = instance.exports.akademi_scale_v1;
assert.equal(scale(3, 4), 12);
assert.equal(scale(-1, 2) >>> 0, 0xffffffff);
console.log('WASM sesuai');
