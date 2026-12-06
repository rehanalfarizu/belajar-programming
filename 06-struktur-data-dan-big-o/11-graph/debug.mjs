const links = new Map([
  ['A', ['B', 'C']],
  ['B', ['D']],
  ['C', ['D']],
  ['D', []],
]);
const pending = ['A'];
const seen = new Set();

for (let head = 0; head < pending.length; head += 1) {
  const room = pending[head];
  console.log(room);
  seen.add(room);
  for (const neighbor of links.get(room)) {
    if (!seen.has(neighbor)) pending.push(neighbor);
  }
}
