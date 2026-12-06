let remaining = 4;
while (remaining > 0) {
  remaining = remaining - 1;
  if (remaining === 0) {
    break;
  }
  if (remaining === 2) {
    continue;
  }
  console.log(remaining);
}
