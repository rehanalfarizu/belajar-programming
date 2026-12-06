import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { lookup } from 'node:dns/promises';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { buildApp, buildProxy, requestHealth, startLocal, stopLocal } from './layanan.mjs';

test('resolver sistem menemukan localhost tanpa jaringan eksternal', async () => {
  const { address } = await lookup('localhost', { family: 4 });
  assert.equal(address, '127.0.0.1');
});

test('HTTPS memeriksa identitas dan kepercayaan, lalu meneruskan health status', async (context) => {
  const dir = mkdtempSync(join(tmpdir(), 'akademi-tls-'));
  context.after(() => rmSync(dir, { recursive: true, force: true }));
  execFileSync('openssl', [
    'req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '1',
    '-subj', '/CN=localhost', '-addext', 'subjectAltName=DNS:localhost',
    '-keyout', join(dir, 'server.key'), '-out', join(dir, 'server.crt'),
  ], { stdio: 'ignore', timeout: 8_000 });
  const cert = readFileSync(join(dir, 'server.crt'));
  const app = buildApp();
  context.after(() => app.server.listening ? stopLocal(app.server) : undefined);
  const upstreamPort = await startLocal(app.server);
  const proxy = buildProxy({ key: readFileSync(join(dir, 'server.key')), cert, upstreamPort });
  context.after(() => proxy.listening ? stopLocal(proxy) : undefined);
  const port = await startLocal(proxy);

  const healthy = await requestHealth(port, cert);
  assert.equal(healthy.status, 200);
  assert.equal(healthy.body, 'ready');
  assert.match(healthy.tls, /^TLSv1\.[23]$/);
  await assert.rejects(() => requestHealth(port), { code: 'DEPTH_ZERO_SELF_SIGNED_CERT' });
  await assert.rejects(() => requestHealth(port, cert, 'incorrect.example'), { code: 'ERR_TLS_CERT_ALTNAME_INVALID' });

  app.beginDrain();
  assert.equal((await requestHealth(port, cert)).status, 503);
  await stopLocal(app.server);
  assert.equal((await requestHealth(port, cert)).status, 502);
});
