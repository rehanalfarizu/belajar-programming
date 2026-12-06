const codes = ["B2", "A1", "B2"];
const seen = new Set();
const counts = new Map();
for (const code of codes) {
  seen.add(code);
  const previous = counts.get(code) ?? 0;
  counts.set(code, previous + 1);
}
console.log(seen.size);
console.log(counts.get("B2"));
