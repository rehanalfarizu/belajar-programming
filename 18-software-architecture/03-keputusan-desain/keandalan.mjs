import { setTimeout as wait } from 'node:timers/promises';

export class TemporaryFailure extends Error {}
export class CircuitOpen extends Error {}

export async function retryNotification(send, notification, options = {}) {
  const {
    deadline = AbortSignal.timeout(500),
    attemptTimeout = () => AbortSignal.timeout(100),
    pause = (delay, signal) => wait(delay, undefined, { signal }),
  } = options;
  const delays = [20, 40];

  for (let attempt = 0; ; attempt += 1) {
    deadline.throwIfAborted();
    const signal = AbortSignal.any([deadline, attemptTimeout()]);

    try {
      signal.throwIfAborted();
      const result = await send(notification, signal);
      signal.throwIfAborted();
      return result;
    } catch (error) {
      deadline.throwIfAborted();
      const recoverable = error instanceof TemporaryFailure || signal.aborted;
      if (!recoverable || attempt === delays.length) throw error;
      await pause(delays[attempt], deadline);
    }
  }
}

export function circuitBreaker(send, { now, threshold = 2, cooldownMs = 100 }) {
  let failures = 0;
  let retryAt = null;
  let generation = 0;
  let probeInFlight = false;

  return async function deliver(...args) {
    const isProbe = retryAt !== null;
    if (isProbe && (probeInFlight || now() < retryAt)) {
      throw new CircuitOpen('Notifikasi sedang ditunda.');
    }
    if (isProbe) probeInFlight = true;
    const startedAtGeneration = generation;

    try {
      const result = await send(...args);
      if (startedAtGeneration === generation) {
        failures = 0;
        if (isProbe) {
          retryAt = null;
          generation += 1;
        }
      }
      return result;
    } catch (error) {
      if (startedAtGeneration === generation && error instanceof TemporaryFailure) {
        failures += 1;
        if (isProbe || failures >= threshold) {
          retryAt = now() + cooldownMs;
          generation += 1;
        }
      }
      throw error;
    } finally {
      if (isProbe) probeInFlight = false;
    }
  };
}
