import { memoryUsage } from 'node:process';

const snapshot = memoryUsage();
console.log(snapshot.heapused > 0);
