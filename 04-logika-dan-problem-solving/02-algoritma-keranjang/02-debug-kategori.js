const entries = [
  { category: "makan", amount: 5000 },
  { category: "makan", amount: 2000 }
];
const category = "makan";
let total = 0;
for (let index = 0; index < entries.length; index = index + 1) {
  const entry = entries[index];
  if (entry.type === category) {
    total = total + entry.amount;
  }
}
console.log(total);
