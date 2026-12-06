import { memoryUsage } from 'node:process';

const snapshot = memoryUsage();
console.log('Proses memakai RAM:', snapshot.rss > 0);
console.log('Heap V8 berisi data:', snapshot.heapUsed > 0);
