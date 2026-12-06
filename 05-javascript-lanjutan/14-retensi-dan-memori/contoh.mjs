import { memoryUsage } from 'node:process';

const retained = [];
for (let id = 1; id <= 3; id += 1) {
  retained.push({ id });
}

console.log('Entri tersimpan:', retained.length);
console.log('Heap terukur:', memoryUsage().heapUsed > 0);
