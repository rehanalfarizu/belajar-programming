import { readFileSync } from 'node:fs';

const text = readFileSync(new URL('./rusak.json', import.meta.url), 'utf8');
console.log(JSON.parse(text).stock);
