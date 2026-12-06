import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import { vector } from '@electric-sql/pglite-pgvector';

test('pgvector merangking vektor dimensi tetap dalam lingkup akses', async (context) => {
  const db = await PGlite.create({ extensions: { vector } });
  context.after(() => db.close());
  await db.exec(`
    CREATE EXTENSION vector;
    CREATE TABLE chunks (
      id text PRIMARY KEY,
      audience text NOT NULL CHECK (audience IN ('public', 'staff')),
      embedding vector(3) NOT NULL
    );
    INSERT INTO chunks VALUES
      ('jam', 'public', '[0.9, 0.1, 0]'),
      ('ruang', 'public', '[0, 1, 0]'),
      ('staff', 'staff', '[1, 0, 0]');
  `);

  async function ranked(point, staff) {
    const { rows } = await db.query(`
      SELECT id, embedding <=> $1::vector AS distance
      FROM chunks
      WHERE audience = 'public' OR ($2::boolean AND audience = 'staff')
      ORDER BY embedding <=> $1::vector, id
      LIMIT 2
    `, [JSON.stringify(point), staff]);
    return rows;
  }

  const publicRows = await ranked([1, 0, 0], false);
  assert.deepEqual(publicRows.map(({ id }) => id), ['jam', 'ruang']);
  assert.ok(publicRows[0].distance < publicRows[1].distance);
  assert.deepEqual((await ranked([1, 0, 0], true)).map(({ id }) => id), ['staff', 'jam']);
  await assert.rejects(() => ranked([1, 0], false), /different vector dimensions|expected 3 dimensions/);
});
