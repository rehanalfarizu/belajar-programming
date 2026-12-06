function* doubles(values) {
  for (const value of values) {
    yield value * 2;
  }
}
const results = doubles([1, 2]);
console.log(results.next().value);
console.log(results.next().value);
console.log(results.next().done);
