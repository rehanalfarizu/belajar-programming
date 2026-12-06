function createCounter(start) {
  let count = start;
  return function increment() {
    count = count + 1;
    return count;
  };
}

const first = createCounter(0);
const second = createCounter(10);
console.log(first());
console.log(second());
console.log(first());
