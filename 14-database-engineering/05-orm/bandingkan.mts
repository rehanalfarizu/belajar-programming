import { PrismaPg } from '@prisma/adapter-pg';
import { gte } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { integer, pgSchema, text } from 'drizzle-orm/pg-core';
import { Pool } from 'pg';
import { PrismaClient } from './generated/client/client.ts';

const rooms = pgSchema('akademi14').table('rooms', {
  id: integer('id').primaryKey(),
  name: text('name').notNull(),
  capacity: integer('capacity').notNull(),
});

export async function compareRooms(connectionString: string, minimum: number) {
  if (!Number.isSafeInteger(minimum) || minimum < 0) throw new RangeError('Kapasitas minimum tidak sah');
  const pool = new Pool({ connectionString, max: 1 });
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString, max: 1 }, { schema: 'akademi14' }),
  });
  const store = drizzle(pool);
  try {
    const raw = await pool.query(
      'SELECT id, name, capacity FROM akademi14.rooms WHERE capacity >= $1 ORDER BY id',
      [minimum],
    );
    const model = await prisma.room.findMany({
      where: { capacity: { gte: minimum } },
      orderBy: { id: 'asc' },
      select: { id: true, name: true, capacity: true },
    });
    const builder = await store.select().from(rooms).where(gte(rooms.capacity, minimum)).orderBy(rooms.id);

    return { sql: raw.rows, prisma: model, drizzle: builder };
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}
