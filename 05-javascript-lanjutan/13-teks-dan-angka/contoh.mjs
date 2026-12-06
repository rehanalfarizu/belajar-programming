const rawUnit = '  KG  ';
const amount = 1.25;
const unit = rawUnit.trim().toLowerCase();
const total = amount * 2;
const shown = total.toFixed(2);

console.log(unit);
console.log(shown);
console.log(typeof total, typeof shown);
