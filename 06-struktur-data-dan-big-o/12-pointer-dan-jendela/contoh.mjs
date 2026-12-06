const values = [1, 2, 4, 7];
let left = 0;
let right = values.length - 1;
const target = 6;

while (left < right) {
  const total = values[left] + values[right];
  if (total === target) {
    console.log('Pasangan:', left, right);
    break;
  }
  if (total < target) left += 1;
  else right -= 1;
}

const size = 2;
let total = values[0] + values[1];
console.log('Jumlah jendela:', total);
for (let end = size; end < values.length; end += 1) {
  total -= values[end - size];
  total += values[end];
  console.log('Jumlah jendela:', total);
}
