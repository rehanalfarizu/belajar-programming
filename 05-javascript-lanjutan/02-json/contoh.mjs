import { readFileSync } from 'node:fs';

const text = readFileSync(new URL('./contoh.json', import.meta.url), 'utf8');
const product = JSON.parse(text);
console.log(product.stock);
console.log(JSON.stringify(product.product));
