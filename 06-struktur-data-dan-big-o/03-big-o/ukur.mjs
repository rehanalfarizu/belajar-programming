import { performance } from 'node:perf_hooks';
import { memoryUsage } from 'node:process';
import { binarySearch, linearSearch } from '../01-pencarian/contoh.mjs';

const batches = 9;
const repeats = 500;
const report = [];

for (const size of [1000, 10000, 80000]) {
  const items = Array.from({ length: size }, (_, index) => index);
  const target = size;

  for (const [name, search] of [['linear', linearSearch], ['biner', binarySearch]]) {
    const observations = [];
    let checksum = 0;
    for (let run = 0; run < repeats; run += 1) {
      search(items, target);
    }
    for (let batch = 0; batch < batches; batch += 1) {
      const start = performance.now();
      for (let run = 0; run < repeats; run += 1) {
        checksum += search(items, target).comparisons;
      }
      observations.push((performance.now() - start) / repeats);
    }
    observations.sort((left, right) => left - right);
    report.push({
      algoritma: name,
      ukuran: size,
      pemeriksaanPerPencarian: checksum / (batches * repeats),
      medianMikrodetik: Math.round(observations[4] * 1e6) / 1000,
      heapMiB: Math.round(memoryUsage().heapUsed / 2 ** 20 * 100) / 100,
    });
  }
}

console.table(report);
