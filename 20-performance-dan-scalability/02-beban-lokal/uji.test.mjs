import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ukurFixture } from './beban.mjs';

test('melaporkan seluruh permintaan yang selesai dan statistik sukses', async () => {
  const result = await ukurFixture({ total: 12, concurrency: 2, queueLimit: 2 });
  assert.equal(result.succeeded, 12);
  assert.equal(result.failed, 0);
  assert.equal(result.rejectedByServer, 0);
  assert.ok(result.p95SuccessMs >= result.p50SuccessMs && result.successPerSecond > 0);
});

test('membatasi konfigurasi sebelum membuka server', async () => {
  await assert.rejects(() => ukurFixture({ total: 1_000_000 }), RangeError);
  await assert.rejects(() => ukurFixture({ concurrency: 0 }), RangeError);
});

test('mekanisme overload merekonsiliasi keberhasilan dan penolakan', async () => {
  const result = await ukurFixture({ total: 32, concurrency: 16, queueLimit: 1 });
  assert.equal(result.succeeded + result.failed, 32);
  assert.ok(result.rejectedByServer > 0);
  assert.equal(result.rejectedByServer, result.failed);
});
