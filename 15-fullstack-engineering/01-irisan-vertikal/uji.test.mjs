import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Pool } from 'pg';
import { makeUser } from '../../13-backend-engineering/03-sesi-dan-izin/sesi.mjs';
import { createBookingApp } from './aplikasi.mjs';
import { createBookingRepository } from './repository.mjs';

test('kontrak HTTP dan PostgreSQL menjaga konflik dan batas pemilik', async (context) => {
  if (!process.env.DATABASE_URL) throw new Error('Gunakan DATABASE_URL yang menunjuk database fixture kosong.');
  const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 });
  let server;
  context.after(async () => {
    try {
      if (server?.listening) await new Promise((resolve) => server.close(resolve));
    } finally {
      await pool.end();
    }
  });
  await pool.query(readFileSync(new URL('./skema.sql', import.meta.url), 'utf8'));
  const accounts = await Promise.all([
    makeUser('fixture-a', 'frasa fiktif a', 'viewer'),
    makeUser('fixture-b', 'frasa fiktif b', 'viewer'),
  ]);
  const repository = createBookingRepository(pool);
  const app = await createBookingApp({ repository, accounts });
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;

  async function login(name, password) {
    const response = await fetch(base + '/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, password }),
    });
    assert.equal(response.status, 200);
    return response.headers.get('set-cookie').split(';', 1)[0];
  }

  assert.equal((await fetch(base + '/api/reservations')).status, 401);
  const owner = await login('fixture-a', 'frasa fiktif a');
  const other = await login('fixture-b', 'frasa fiktif b');
  const post = { method: 'POST', headers: { Cookie: owner, 'Content-Type': 'application/json' } };

  const invalid = await fetch(base + '/api/reservations', { ...post, body: JSON.stringify({ title: '  ', slot: 'pagi' }) });
  assert.equal(invalid.status, 400);

  const data = { ...post, body: JSON.stringify({ title: 'Pertemuan', slot: 'pagi', owner: 'fixture-b' }) };
  const results = await Promise.all([
    fetch(base + '/api/reservations', data),
    fetch(base + '/api/reservations', data),
  ]);
  assert.deepEqual(results.map((result) => result.status).sort(), [201, 409]);
  const created = await results.find((result) => result.status === 201).json();
  assert.equal(created.title, 'Pertemuan');
  assert.deepEqual(await (await fetch(base + '/api/reservations', { headers: { Cookie: owner } })).json(), {
    reservations: [created],
  });
  assert.deepEqual(await (await fetch(base + '/api/reservations', { headers: { Cookie: other } })).json(), {
    reservations: [],
  });

  const path = base + '/api/reservations/' + created.id;
  assert.equal((await fetch(path, { method: 'DELETE', headers: { Cookie: other } })).status, 404);
  assert.equal((await fetch(path, { method: 'DELETE', headers: { Cookie: owner } })).status, 204);
  assert.deepEqual(await repository.list('fixture-a'), []);
});
