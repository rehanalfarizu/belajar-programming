import { deepEqual, rejects } from 'node:assert/strict';
import { test } from 'node:test';
import { compareRooms } from './bandingkan.mts';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('Tetapkan DATABASE_URL ke database fixture Modul 14 terlebih dahulu.');

test('ketiga pendekatan membaca data yang sama', async () => {
  const result = await compareRooms(url, 4);
  const expected = [
    { id: 1, name: 'Baca A', capacity: 6 },
    { id: 2, name: 'Baca B', capacity: 4 },
  ];
  deepEqual(result.sql, expected);
  deepEqual(result.prisma, expected);
  deepEqual(result.drizzle, expected);
});

test('nilai kosong dan batas masukan terlihat', async () => {
  deepEqual(await compareRooms(url, 1000), { sql: [], prisma: [], drizzle: [] });
  await rejects(compareRooms(url, -1), RangeError);
});
