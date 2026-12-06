import { formatQuantity } from './format.mjs';

type DisplayOptions = { decimals: 0 | 1 | 2; language: string };

const options = {
  decimals: 1,
  language: 'id',
} satisfies DisplayOptions;

const display = Number((1.5).toFixed(options.decimals));
console.log(formatQuantity(display));
console.log(options.language);
