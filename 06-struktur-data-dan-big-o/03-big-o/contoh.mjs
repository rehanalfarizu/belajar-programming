let pairs = 0;
const size = 3;
for (let left = 0; left < size; left = left + 1) {
  for (let right = left + 1; right < size; right = right + 1) {
    pairs = pairs + 1;
  }
}
console.log(pairs);
