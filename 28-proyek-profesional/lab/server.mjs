import { once } from 'node:events';
import { Pool } from 'pg';
import { createInventoryApi } from './api.mjs';
import { postgresRepository } from './repository.mjs';

const { DATABASE_URL, AKADEMI_TOKEN_ADMIN, AKADEMI_TOKEN_OPERATOR } = process.env;
if (!DATABASE_URL || !AKADEMI_TOKEN_ADMIN || !AKADEMI_TOKEN_OPERATOR
    || AKADEMI_TOKEN_ADMIN === AKADEMI_TOKEN_OPERATOR
    || [AKADEMI_TOKEN_ADMIN, AKADEMI_TOKEN_OPERATOR].some((token) => !/^[A-Za-z0-9_-]{16,128}$/.test(token))) {
  throw new Error('isi DATABASE_URL latihan dan dua token fixture yang berbeda.');
}
const tokens = new Map([
  [AKADEMI_TOKEN_ADMIN, { id: 'admin-fixture', role: 'admin' }],
  [AKADEMI_TOKEN_OPERATOR, { id: 'operator-fixture', role: 'operator' }],
]);
const pool = new Pool({ connectionString: DATABASE_URL, max: 4, connectionTimeoutMillis: 2_000 });
const app = createInventoryApi({ repository: postgresRepository(pool), tokens });
const server = app.listen(Number(process.env.PORT ?? 32800), '127.0.0.1');
await once(server, 'listening');
console.log(`capstone berjalan pada port ${server.address().port}`);
async function shutdown() {
  await new Promise((resolve) => server.close(resolve));
  await pool.end();
}
process.once('SIGTERM', shutdown);
process.once('SIGINT', shutdown);
