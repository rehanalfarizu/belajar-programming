const prices = [2000, 3500, 1000];
let total = 0;
for (let index = 0; index < prices.length; index = index + 1) {
  total = total + prices[index];
}
console.log(total);
