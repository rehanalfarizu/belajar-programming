const heap = [3, 5, 4];
heap.push(2);
let index = heap.length - 1;

while (index > 0) {
  const parent = Math.floor((index - 1) / 2);
  if (heap[parent] <= heap[index]) break;
  [heap[parent], heap[index]] = [heap[index], heap[parent]];
  index = parent;
}

console.log(JSON.stringify(heap));
