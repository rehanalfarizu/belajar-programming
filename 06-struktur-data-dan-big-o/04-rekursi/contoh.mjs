function sumThrough(count) {
  if (count === 0) return 0;
  return count + sumThrough(count - 1);
}

console.log(sumThrough(3));
