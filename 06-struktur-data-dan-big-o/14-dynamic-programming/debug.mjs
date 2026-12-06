const coins = [3, 4];
const target = 5;
const best = Array(target + 1).fill(0);

for (let amount = 1; amount <= target; amount += 1) {
  for (const coin of coins) {
    if (coin > amount) continue;
    best[amount] = Math.min(best[amount], best[amount - coin] + 1);
  }
}

console.log(best[target]);
