const slots = [
  { label: 'B', start: 2, end: 4 },
  { label: 'C', start: 3, end: 5 },
  { label: 'A', start: 1, end: 3 },
];
const order = [...slots].sort((first, second) => first.end - second.end);
const chosen = [];
let freeAt = 0;

for (const slot of order) {
  if (slot.start < freeAt) continue;
  chosen.push(slot.label);
  freeAt = slot.end;
}

console.log(chosen.join(' '));
