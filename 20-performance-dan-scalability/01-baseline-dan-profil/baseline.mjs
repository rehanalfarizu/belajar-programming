import { performance } from 'node:perf_hooks';

export function percentile(values, quantile) {
  if (!Number.isFinite(quantile) || quantile <= 0 || quantile > 1) {
    throw new RangeError('kuantil harus lebih dari 0 sampai 1');
  }
  if (values.some((value) => !Number.isFinite(value) || value < 0)) {
    throw new RangeError('durasi harus berhingga dan nonnegatif');
  }
  if (values.length === 0) return null;
  const sorted = [...values].sort((left, right) => left - right);
  return sorted[Math.ceil(sorted.length * quantile) - 1];
}

function scan(ids, lookups) {
  let hits = 0;
  for (const wanted of lookups) {
    if (ids.includes(wanted)) hits += 1;
  }
  return hits;
}

function lookupSet(ids, lookups) {
  const index = new Set(ids);
  let hits = 0;
  for (const wanted of lookups) {
    if (index.has(wanted)) hits += 1;
  }
  return hits;
}

export function compare(size = 8_000, queries = 600, runs = 12) {
  const ids = Array.from({ length: size }, (_, i) => i * 2);
  const wanted = Array.from({ length: queries }, (_, i) => (i * 1_791) % (size * 2));
  const algorithms = [scan, lookupSet];
  const samples = [[], []];
  const hits = algorithms.map((algorithm) => algorithm(ids, wanted));
  for (let run = 0; run < runs; run += 1) {
    for (const index of [run % 2, (run + 1) % 2]) {
      const started = performance.now();
      const result = algorithms[index](ids, wanted);
      samples[index].push(performance.now() - started);
      if (result !== hits[0]) throw new Error('hasil kedua algoritma berbeda');
    }
  }
  return algorithms.map((algorithm, index) => ({
    scenario: algorithm.name,
    hits: hits[index],
    samples: samples[index].length,
    p50Ms: percentile(samples[index], 0.5),
    p95Ms: percentile(samples[index], 0.95),
  }));
}

if (import.meta.main) {
  if (process.argv.includes('--ukur')) {
    console.table(compare());
  } else {
    console.log(percentile([1, 2, 12, 3, 5], 0.5));
    console.log(percentile([1, 2, 12, 3, 5], 0.95));
  }
}
