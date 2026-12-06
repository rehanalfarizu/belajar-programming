let count = 0;

function createCounter() {
  return function increment() {
    count = count + 1;
    return count;
  };
}

const first = createCounter();
const second = createCounter();
console.log(first());
console.log(second());
console.log(first());
