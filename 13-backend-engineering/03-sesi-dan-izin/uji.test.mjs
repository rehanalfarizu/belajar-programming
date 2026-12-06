import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';
import { createSessionApp, makeUser } from './sesi.mjs';

async function start(context, options) {
  const users = await Promise.all([
    makeUser('anak-lab', 'frasa fiktif 1', 'viewer'),
    makeUser('mentor-lab', 'frasa fiktif 2', 'admin'),
  ]);
  const app = await createSessionApp(users, options);
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  context.after(() => new Promise((resolve) => server.close(resolve)));
  return 'http://127.0.0.1:' + server.address().port;
}

function login(base, name, password) {
  return fetch(base + '/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, password }),
  });
}

test('membedakan sesi absen, peran pembaca, dan peran admin', async (context) => {
  const base = await start(context, { secureCookies: true });
  assert.equal((await fetch(base + '/profil')).status, 401);
  const viewer = await login(base, 'anak-lab', 'frasa fiktif 1');
  assert.equal(viewer.status, 200);
  const header = viewer.headers.get('set-cookie');
  assert.match(header, /HttpOnly/);
  assert.match(header, /SameSite=Strict/);
  assert.match(header, /Secure/);
  const viewerCookie = header.split(';', 1)[0];
  assert.equal((await fetch(base + '/profil', { headers: { Cookie: viewerCookie } })).status, 200);
  assert.equal((await fetch(base + '/admin/agenda', { headers: { Cookie: viewerCookie } })).status, 403);
  const admin = await login(base, 'mentor-lab', 'frasa fiktif 2');
  const adminCookie = admin.headers.get('set-cookie').split(';', 1)[0];
  const authorized = await fetch(base + '/admin/agenda', { headers: { Cookie: adminCookie } });
  assert.equal(authorized.status, 200);
  assert.deepEqual(await authorized.json(), { count: 2 });
});

test('logout dan kedaluwarsa menolak sesi lama', async (context) => {
  let time = 0;
  const base = await start(context, { clock: () => time });
  const first = await login(base, 'anak-lab', 'frasa fiktif 1');
  const firstCookie = first.headers.get('set-cookie').split(';', 1)[0];
  assert.equal((await fetch(base + '/logout', { method: 'POST', headers: { Cookie: firstCookie } })).status, 204);
  assert.equal((await fetch(base + '/profil', { headers: { Cookie: firstCookie } })).status, 401);

  const second = await login(base, 'anak-lab', 'frasa fiktif 1');
  const secondCookie = second.headers.get('set-cookie').split(';', 1)[0];
  time = 15 * 60 * 1000;
  assert.equal((await fetch(base + '/profil', { headers: { Cookie: secondCookie } })).status, 401);
});

test('kredensial tidak sah generik dan percobaan berulang dibatasi', async (context) => {
  const base = await start(context, { clock: () => 0 });
  for (const name of ['anak-lab', 'tidak-ada', 'anak-lab', 'anak-lab', 'anak-lab']) {
    const response = await login(base, name, 'salah');
    assert.equal(response.status, 401);
    assert.deepEqual(await response.json(), { error: 'Kredensial tidak sesuai' });
  }
  const denied = await login(base, 'anak-lab', 'salah');
  assert.equal(denied.status, 429);
  assert.equal(denied.headers.get('retry-after'), '60');
});
