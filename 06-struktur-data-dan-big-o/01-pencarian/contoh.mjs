export function linearSearch(items, target) {
  let comparisons = 0;
  for (let index = 0; index < items.length; index = index + 1) {
    comparisons = comparisons + 1;
    if (items[index] === target) return { index, comparisons };
  }
  return { index: -1, comparisons };
}

export function binarySearch(items, target) {
  let left = 0;
  let right = items.length - 1;
  let comparisons = 0;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    const item = items[mid];
    comparisons = comparisons + 1;
    if (item === target) return { index: mid, comparisons };
    if (item < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return { index: -1, comparisons };
}

if (import.meta.main) {
  const items = [1, 2, 4, 8, 12, 16, 20];
  const linear = linearSearch(items, 16);
  const binary = binarySearch(items, 16);
  console.log(linear.index, linear.comparisons);
  console.log(binary.index, binary.comparisons);
}
