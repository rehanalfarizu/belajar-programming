import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readRemoteStock } from './latihan.mjs';

const url = 'https://toko.example/status';

test('nilai 0 sah dan permintaan hanya satu kali', async () => {
  let calls = 0;
  const load = async (received) => {
    calls += 1;
    assert.equal(received, url);
    return new Response('{"stock":0}');
  };
  assert.equal(await readRemoteStock(load, url), 0);
  assert.equal(calls, 1);
});

test('status gagal ditangani sebelum membaca badan', async () => {
  const load = async () => new Response('{', { status: 503 });
  await assert.rejects(readRemoteStock(load, url), { message: 'Status HTTP tidak berhasil' });
});

test('JSON atau tipe data tidak sah ditolak', async () => {
  const invalidJson = async () => new Response('{');
  const invalidStock = async () => new Response('{"stock":"5"}');
  await assert.rejects(readRemoteStock(invalidJson, url), SyntaxError);
  await assert.rejects(readRemoteStock(invalidStock, url), { message: 'Stok tidak valid' });
});

test('JSON null dan properti absen memberi error domain', async () => {
  for (const body of ['null', '{}']) {
    const load = async () => new Response(body);
    await assert.rejects(readRemoteStock(load, url), { message: 'Stok tidak valid' });
  }
});

test('kegagalan pembaca diteruskan', async () => {
  const problem = new Error('I/O');
  const fail = async () => { throw problem; };
  await assert.rejects(readRemoteStock(fail, url), (error) => error === problem);
});
