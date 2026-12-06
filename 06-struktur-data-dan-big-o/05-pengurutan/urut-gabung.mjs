function mergeSorted(left, right) {
  const joined = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      joined.push(left[i]);
      i += 1;
    } else {
      joined.push(right[j]);
      j += 1;
    }
  }
  return [...joined, ...left.slice(i), ...right.slice(j)];
}

function mergeSort(values) {
  if (values.length < 2) return values.slice();
  const middle = Math.floor(values.length / 2);
  return mergeSorted(mergeSort(values.slice(0, middle)), mergeSort(values.slice(middle)));
}

for (const values of [[4, 1, 3, 2], [2, 1, 1, 2], []]) {
  console.log(JSON.stringify(mergeSort(values)));
}
