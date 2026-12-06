import express from 'express';
import { fileURLToPath } from 'node:url';
import { Pool } from 'pg';
import { makeUser } from '../../13-backend-engineering/03-sesi-dan-izin/sesi.mjs';
import { createBookingApp } from './aplikasi.mjs';
import { createBookingRepository } from './repository.mjs';

const password = process.env.AKADEMI_BOOKING_PASSWORD;
const database = process.env.DATABASE_URL;
if (!database || !password) throw new Error('Tetapkan DATABASE_URL dan AKADEMI_BOOKING_PASSWORD untuk lab lokal.');

const account = await makeUser('pelajar-lab', password, 'viewer');
const pool = new Pool({ connectionString: database, max: 3 });
try {
  await pool.query('SELECT 1 FROM akademi15.reservations LIMIT 1');
  const app = await createBookingApp({
    repository: createBookingRepository(pool),
    accounts: [account],
    serveFrontend: express.static(fileURLToPath(new URL('./dist', import.meta.url))),
  });
  const server = app.listen(3015, '127.0.0.1', () => console.log('Lab berjalan pada http://127.0.0.1:3015'));
  function shutdown() {
    server.close(() => pool.end());
  }
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
} catch (error) {
  await pool.end();
  throw error;
}
