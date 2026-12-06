const counts = new Map();
for (const code of ["A1", "A1", "A1"]) {
  counts.set(code, 1);
}
console.log(counts.get("A1"));
