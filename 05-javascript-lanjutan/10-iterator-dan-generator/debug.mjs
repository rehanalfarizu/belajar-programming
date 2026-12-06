function* doubles(values) {
  for (const value of values) {
    return value * 2;
  }
}
console.log(doubles([1, 2]).next());
