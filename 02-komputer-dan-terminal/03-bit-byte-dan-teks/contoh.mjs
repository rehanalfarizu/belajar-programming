import { Buffer } from 'node:buffer';

const quantity = 13;
console.log(quantity.toString(2));
console.log(Buffer.from('A', 'utf8').length);
console.log(Buffer.from('\u00e9', 'utf8').length);
