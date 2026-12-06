let remaining = 0;
class Counter {
  constructor(start) {
    remaining = start;
  }

  get remaining() {
    return remaining;
  }
}
const first = new Counter(3);
const second = new Counter(1);
console.log(first.remaining, second.remaining);
