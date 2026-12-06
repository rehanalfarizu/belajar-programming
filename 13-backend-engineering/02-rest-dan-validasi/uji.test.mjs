import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { createCatalogApp } from './katalog.mjs';

async function start(context) {
  const server = createCatalogApp([{ id: 1, name: 'Buku', stock: 4 }]).listen(0, '127.0.0.1');
  await once(server, 'listening');
  context.after(() => new Promise((resolve) => server.close(resolve)));
  return 'http://127.0.0.1:' + server.address().port;
}

function jsonRequest(method, body) {
  return { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
}

test('membuat, membaca, mengganti, dan menghapus barang', async (context) => {
  const base = await start(context);
  const added = await fetch(base + '/items', jsonRequest('POST', { name: ' Map ', stock: 0 }));
  assert.equal(added.status, 201);
  const location = added.headers.get('location');
  assert.equal(location, '/items/2');
  assert.deepEqual(await added.json(), { id: 2, name: 'Map', stock: 0 });
  assert.equal((await fetch(base + location)).status, 200);

  const updated = await fetch(base + location, jsonRequest('PUT', { name: 'Map tebal', stock: 3 }));
  assert.deepEqual(await updated.json(), { id: 2, name: 'Map tebal', stock: 3 });

  const removed = await fetch(base + location, { method: 'DELETE' });
  assert.equal(removed.status, 204);
  assert.equal(await removed.text(), '');
  assert.equal((await fetch(base + location)).status, 404);
});

test('membedakan daftar kosong, filter, dan halaman', async (context) => {
  const base = await start(context);
  await fetch(base + '/items', jsonRequest('POST', { name: 'Atlas', stock: 1 }));
  const page = await fetch(base + '/items?sort=name&limit=1&offset=1');
  assert.deepEqual(await page.json(), { items: [{ id: 1, name: 'Buku', stock: 4 }], total: 2 });
  const filtered = await fetch(base + '/items?q=tidak-ada');
  assert.deepEqual(await filtered.json(), { items: [], total: 0 });
  assert.equal((await fetch(base + '/items?limit=0')).status, 400);
});

test('memvalidasi body, jenis, ukuran, dan id sebelum menyimpan', async (context) => {
  const base = await start(context);
  const invalid = await fetch(base + '/items', jsonRequest('POST', { name: 'Pensil', stock: '0' }));
  assert.equal(invalid.status, 400);
  assert.equal((await fetch(base + '/items/1e0')).status, 400);

  const plain = await fetch(base + '/items', { method: 'POST', body: 'teks' });
  assert.equal(plain.status, 415);
  const badJson = await fetch(base + '/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{' });
  assert.equal(badJson.status, 400);
  const tooBig = await fetch(base + '/items', jsonRequest('POST', { name: 'a'.repeat(4200), stock: 0 }));
  assert.equal(tooBig.status, 413);
  assert.deepEqual(await (await fetch(base + '/items')).json(), { items: [{ id: 1, name: 'Buku', stock: 4 }], total: 1 });
});
