export function remaining(capacity, reserved) {
  if (!Number.isSafeInteger(capacity) || !Number.isSafeInteger(reserved)
    || capacity < 0 || reserved < 0 || reserved > capacity) {
    return null;
  }
  return capacity - reserved;
}

if (import.meta.main) {
  console.log(remaining(4, 1));
  console.log(remaining(4, 4));
  console.log(remaining(4, 5));
}
