function countDownSteps(start) {
  if (start === 0) return 0;
  return 1 + countDownSteps(start - 2);
}

console.log(countDownSteps(5));
