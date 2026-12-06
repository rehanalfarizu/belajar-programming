import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { Pool } from 'pg';
import { createInventoryApi } from './api.mjs';
import { postgresRepository } from './repository.mjs';

const tokens = new Map([['operator-fixture', { id: 'operator', role: 'operator' }],
  ['admin-fixture', { id: 'admin', role: 'admin' }]]);

test('kontrak awal HTTP, akses, dan validasi tanpa basis data', async (context) => {
  const server = createInventoryApi({ tokens, repository: { list: async () => [] } }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  context.after(() => new Promise((resolve) => server.close(resolve)));
  const base = `http://127.0.0.1:${server.address().port}`;
  assert.equal((await fetch(base + '/health')).status, 200);
  assert.match(await (await fetch(base)).text(), /Inventaris latihan/);
  assert.equal((await fetch(base + '/api/stock')).status, 401);
  assert.equal((await fetch(base + '/api/stock', {
    method: 'POST', headers: { Authorization: 'Bearer operator-fixture' },
  })).status, 403);
  assert.equal((await fetch(base + '/api/movements', {
    method: 'POST',
    headers: { Authorization: 'Bearer operator-fixture', 'Content-Type': 'application/json' },
    body: JSON.stringify({ sku: 'A', id: randomUUID(), delta: 0 }),
  })).status, 422);
});

const connectionString = process.env.AKADEMI_CAPSTONE_TEST_URL;
test('dua request atas satu unit, ledger rollback, dan idempotensi', { skip: !connectionString }, async (context) => {
  const pool = new Pool({ connectionString, max: process.env.AKADEMI_SINGLE_DB_CONNECTION ? 1 : 3,
    connectionTimeoutMillis: 2_000 });
  context.after(() => pool.end());
  const schema = await readFile(new URL('skema.sql', import.meta.url), 'utf8');
  await pool.query(schema);
  const repository = postgresRepository(pool);
  const server = createInventoryApi({ tokens, repository }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  context.after(() => new Promise((resolve) => server.close(resolve)));
  const base = `http://127.0.0.1:${server.address().port}`;
  const post = (path, token, data) => fetch(base + '/api/' + path, {
    method: 'POST', signal: AbortSignal.timeout(3_000),
    headers: { Authorization: `Bearer ${token}-fixture`, 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  assert.equal((await post('stock', 'admin', { sku: 'A', label: 'Sampel', units: 1 })).status, 201);
  assert.equal((await post('stock', 'admin', { sku: 'A', label: 'Duplikat', units: 1 })).status, 409);
  const left = { sku: 'A', id: randomUUID(), delta: -1 };
  const right = { ...left, id: randomUUID() };
  const [first, second] = await Promise.all([left, right].map((move) => post('movements', 'operator', move)));
  assert.deepEqual([first.status, second.status].sort(), [201, 409]);
  const recorded = first.status === 201 ? left : right;
  const replay = await post('movements', 'operator', recorded);
  assert.equal(replay.status, 200);
  assert.deepEqual(await replay.json(), { kind: 'replayed', units: 0 });
  assert.equal((await post('movements', 'operator', { ...recorded, delta: 2 })).status, 409);
  assert.equal((await post('movements', 'operator', { sku: 'Z', id: randomUUID(), delta: 1 })).status, 404);
  assert.deepEqual(await repository.list(), [{ sku: 'A', label: 'Sampel', units: 0 }]);
  const ledger = await pool.query('SELECT sku, units_after FROM movement');
  assert.deepEqual(ledger.rows, [{ sku: 'A', units_after: 0 }]);
});

test('UI mempertahankan ID saat hasil request belum diketahui', async (context) => {
  const { JSDOM } = await import('jsdom');
  const [html, script] = await Promise.all(['public/index.html', 'public/stok.js']
    .map((name) => readFile(new URL(name, import.meta.url), 'utf8')));
  const { window } = new JSDOM(html, { runScripts: 'outside-only', url: 'http://127.0.0.1/' });
  context.after(() => window.close());
  const sent = [];
  window.fetch = async (path, options) => {
    if (path === '/api/stock') return Response.json([{ sku: 'A', label: 'Sampel', units: 0 }]);
    sent.push(JSON.parse(options.body));
    if (sent.length === 1) throw new Error('response simulasi hilang setelah pencatatan');
    return Response.json({ kind: 'replayed', units: 0 });
  };
  window.eval(script);
  const { document } = window;
  document.querySelector('[name=token]').value = 'operator-fixture';
  document.querySelector('[name=sku]').value = 'A';
  document.querySelector('[name=delta]').value = '-1';
  const form = document.querySelector('form');
  const submit = () => form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));

  function observe(element, pattern) {
    return new Promise((resolve, reject) => {
      const observer = new window.MutationObserver(() => {
        if (!pattern.test(element.textContent)) return;
        observer.disconnect();
        clearTimeout(deadline);
        resolve();
      });
      const deadline = setTimeout(() => {
        observer.disconnect();
        reject(new Error('keadaan DOM yang ditunggu tidak muncul'));
      }, 1_000);
      observer.observe(element, { childList: true, subtree: true, characterData: true });
    });
  }

  const warning = observe(document.querySelector('[role=status]'), /belum diketahui/);
  submit();
  await warning;
  const refreshed = observe(document.querySelector('ul'), /Sampel/);
  submit();
  await refreshed;
  assert.equal(sent.length, 2);
  assert.equal(sent[0].id, sent[1].id);
  assert.match(document.querySelector('li').textContent, /A · Sampel · 0/);
});
