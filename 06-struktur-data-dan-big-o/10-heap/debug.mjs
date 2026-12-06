const heap = [1, 4, 2, 7];
heap[0] = heap.pop();

if (heap[0] > heap[1]) {
  [heap[0], heap[1]] = [heap[1], heap[0]];
}

console.log(JSON.stringify(heap));
