const entries = [
  { key: 1, value: 'A' },
  { key: 4, value: 'B' },
  { key: 2, value: 'C' },
];
const buckets = [[], [], []];
for (const { key, value } of entries) {
  buckets[key % buckets.length].push({ key, value });
}

function lookup(key) {
  const bucket = buckets[key % buckets.length];
  const entry = bucket.find((item) => item.key === key);
  return entry?.value;
}

console.log(lookup(1), lookup(4), lookup(2));
