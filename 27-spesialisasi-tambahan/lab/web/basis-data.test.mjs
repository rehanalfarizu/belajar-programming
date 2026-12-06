import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { test } from 'node:test';
import { MongoClient } from 'mongodb';
import { createClient } from 'redis';

function requireLocal(connection, protocol) {
  const address = new URL(connection);
  assert.equal(address.protocol, protocol);
  assert.equal(address.hostname, '127.0.0.1');
  assert.ok(address.port);
  return connection;
}

const redisUrl = process.env.AKADEMI_REDIS_URL;
test('Redis menyimpan nilai cache yang memiliki TTL', { skip: !redisUrl }, async () => {
  const client = createClient({ url: requireLocal(redisUrl, 'redis:'), socket: { connectTimeout: 2_000, reconnectStrategy: false } });
  client.on('error', () => {});
  await client.connect();
  const key = `akademi:${randomUUID()}`;
  try {
    assert.equal(await client.get(key), null);
    await client.set(key, 'booking:siap', { PX: 10_000 });
    assert.equal(await client.get(key), 'booking:siap');
    assert.ok(await client.pTTL(key) > 0);
  } finally {
    try { await client.del(key); } finally { await client.close(); }
  }
});

const mongoUrl = process.env.AKADEMI_MONGO_URL;
test('MongoDB memfilter objek serta menjaga SKU unik', { skip: !mongoUrl }, async () => {
  const client = new MongoClient(requireLocal(mongoUrl, 'mongodb:'), { serverSelectionTimeoutMS: 2_000 });
  const database = client.db('akademi_' + randomUUID().replaceAll('-', ''));
  try {
    const collection = database.collection('bookings');
    await collection.createIndex({ sku: 1 }, { unique: true });
    await collection.insertMany([{ sku: 'A', ready: true }, { sku: 'B', ready: false }]);
    const result = await collection.find({ ready: true }, { projection: { sku: 1, _id: 0 } }).toArray();
    assert.deepEqual(result, [{ sku: 'A' }]);
    await assert.rejects(collection.insertOne({ sku: 'A', ready: false }), { code: 11000 });
  } finally {
    try { await database.dropDatabase(); } finally { await client.close(); }
  }
});
