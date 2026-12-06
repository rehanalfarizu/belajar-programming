class Counter {
  #remaining;

  constructor(start) {
    this.#remaining = start;
  }

  get remaining() {
    return this.#remaining;
  }

  take() {
    if (this.#remaining === 0) return false;
    this.#remaining -= 1;
    return true;
  }
}

const first = new Counter(2);
const second = new Counter(1);
console.log(first.take(), first.remaining, second.remaining);
console.log(Object.getPrototypeOf(first) === Counter.prototype);
