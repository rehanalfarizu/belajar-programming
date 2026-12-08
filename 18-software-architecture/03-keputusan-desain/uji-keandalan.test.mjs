import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CircuitOpen, TemporaryFailure, circuitBreaker, retryNotification } from './keandalan.mjs';

function liveSignal() {
  return new AbortController().signal;
}

test('kegagalan sementara diulang dengan ID yang sama', async () => {
  const calls = [];
  const waits = [];
  const notification = { id: 'booking-1' };
  const send = async (message, signal) => {
    signal.throwIfAborted();
    calls.push(message.id);
    if (calls.length === 1) throw new TemporaryFailure('sementara');
    return 'diterima';
  };

  const result = await retryNotification(send, notification, {
    deadline: liveSignal(), attemptTimeout: liveSignal, pause: async (delay) => { waits.push(delay); },
  });
  assert.equal(result, 'diterima');
  assert.deepEqual(calls, ['booking-1', 'booking-1']);
  assert.deepEqual(waits, [20]);
});

test('kegagalan permanen berhenti setelah satu panggilan dan sementara dibatasi tiga', async () => {
  for (const [failure, expectedCalls] of [[new TypeError('tujuan salah'), 1], [new TemporaryFailure(), 3]]) {
    let calls = 0;
    await assert.rejects(retryNotification(async () => {
      calls += 1;
      throw failure;
    }, {}, {
      deadline: liveSignal(), attemptTimeout: liveSignal, pause: async () => {},
    }), failure);
    assert.equal(calls, expectedCalls);
  }
});

test('timeout upaya pertama mencegah pekerjaan yang sudah kedaluwarsa', async () => {
  const timeout = new DOMException('batas waktu upaya', 'TimeoutError');
  const timeouts = [AbortSignal.abort(timeout), liveSignal()];
  let calls = 0;
  const result = await retryNotification(async () => {
    calls += 1;
    return 'diterima';
  }, {}, {
    deadline: liveSignal(), attemptTimeout: () => timeouts.shift(), pause: async () => {},
  });
  assert.equal(result, 'diterima');
  assert.equal(calls, 1);
  assert.equal(timeouts.length, 0);
});

test('deadline keseluruhan menghentikan pekerjaan sebelum percobaan ulang', async () => {
  const deadline = new AbortController();
  let calls = 0;
  await assert.rejects(retryNotification(async () => {
    calls += 1;
    deadline.abort(new DOMException('batas waktu keseluruhan', 'TimeoutError'));
    throw new TemporaryFailure();
  }, {}, { deadline: deadline.signal, attemptTimeout: liveSignal }), { name: 'TimeoutError' });
  assert.equal(calls, 1);
});

test('breaker terbuka menahan panggilan lalu mengizinkan satu percobaan pemulihan', async () => {
  let clock = 0;
  let calls = 0;
  let completeProbe;
  const send = async () => {
    calls += 1;
    if (calls <= 2) throw new TemporaryFailure();
    if (calls === 3) return new Promise((resolve) => { completeProbe = resolve; });
    return 'normal';
  };
  const deliver = circuitBreaker(send, { now: () => clock });

  await assert.rejects(deliver(), TemporaryFailure);
  await assert.rejects(deliver(), TemporaryFailure);
  await assert.rejects(deliver(), CircuitOpen);
  assert.equal(calls, 2);
  clock = 100;
  const probe = deliver();
  await assert.rejects(deliver(), CircuitOpen);
  completeProbe('pulih');
  assert.equal(await probe, 'pulih');
  assert.equal(await deliver(), 'normal');
  assert.equal(calls, 4);
});

test('hasil panggilan lama tidak menutup breaker yang sudah terbuka', async () => {
  let resolveOlder;
  const send = async (kind) => {
    if (kind === 'lama') return new Promise((resolve) => { resolveOlder = resolve; });
    throw new TemporaryFailure();
  };
  const deliver = circuitBreaker(send, { now: () => 0, threshold: 1 });

  const older = deliver('lama');
  await assert.rejects(deliver('baru'), TemporaryFailure);
  resolveOlder('selesai');
  assert.equal(await older, 'selesai');
  await assert.rejects(deliver('lain'), CircuitOpen);
});
