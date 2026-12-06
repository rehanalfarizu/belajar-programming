const links = new Map([
  ['A', ['B', 'C']],
  ['B', ['D']],
  ['C', ['A', 'D']],
  ['D', []],
]);

function breadthFirst(start) {
  const pending = [start];
  const seen = new Set([start]);

  for (let head = 0; head < pending.length; head += 1) {
    for (const neighbor of links.get(pending[head])) {
      if (seen.has(neighbor)) continue;
      seen.add(neighbor);
      pending.push(neighbor);
    }
  }

  return pending;
}

function depthFirst(room, seen) {
  if (seen.has(room)) return;
  seen.add(room);
  for (const neighbor of links.get(room)) {
    depthFirst(neighbor, seen);
  }
}

const visitedDepthFirst = new Set();
depthFirst('A', visitedDepthFirst);
console.log('BFS:', breadthFirst('A').join(' '));
console.log('DFS:', [...visitedDepthFirst].join(' '));
