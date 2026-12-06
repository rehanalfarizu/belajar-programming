const items = [1, 2, 4, 8, 12, 16, 20];
const target = 16;
const mid = Math.floor((items.length - 1) / 2);
if (items[mid] === target) {
  console.log(mid);
} else {
  console.log(-1);
}
