import { once } from 'node:events';
import { createServer } from 'node:http';
import { performance } from 'node:perf_hooks';
import { setTimeout as delay } from 'node:timers/promises';
import { percentile } from '../01-baseline-dan-profil/baseline.mjs';

export async function ukurFixture({ total = 48, concurrency = 4, queueLimit = 8 } = {}) {
  const limits = [[total, 1, 400], [concurrency, 1, 32], [queueLimit, 1, 32]];
  if (limits.some(([value, min, max]) => !Number.isInteger(value) || value < min || value > max)) {
    throw new RangeError('jumlah pekerjaan atau konkurensi di luar batas fixture');
  }
  let active = 0;
  let rejected = 0;
  const server = createServer(async (_request, response) => {
    if (active >= queueLimit) {
      rejected += 1;
      response.writeHead(503).end('sibuk');
      return;
    }
    active += 1;
    try {
      await delay(12);
      response.writeHead(200).end('selesai');
    } finally {
      active -= 1;
    }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const url = new URL('http://127.0.0.1');
  url.port = server.address().port;
  let next = 0;
  const successes = [];
  let failed = 0;
  const started = performance.now();
  try {
    await Promise.all(Array.from({ length: Math.min(total, concurrency) }, async () => {
      while (next < total) {
        next += 1;
        const start = performance.now();
        try {
          const response = await fetch(url, { signal: AbortSignal.timeout(1_000) });
          await response.text();
          if (response.ok) successes.push(performance.now() - start);
          else failed += 1;
        } catch {
          failed += 1;
        }
      }
    }));
    const seconds = (performance.now() - started) / 1_000;
    return {
      total,
      succeeded: successes.length,
      failed,
      rejectedByServer: rejected,
      successPerSecond: successes.length / seconds,
      p50SuccessMs: percentile(successes, 0.5),
      p95SuccessMs: percentile(successes, 0.95),
    };
  } finally {
    server.closeAllConnections();
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

if (import.meta.main) {
  const [total, concurrency, queueLimit] = process.argv.slice(2).map(Number);
  console.log(await ukurFixture({ total, concurrency, queueLimit }));
}
