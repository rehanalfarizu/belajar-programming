const slots = [
  { label: 'Z', start: 3, end: 4 },
  { label: 'Y', start: 1, end: 3 },
  { label: 'X', start: 0, end: 5 },
];
const order = [...slots].sort((first, second) => first.start - second.start);
let freeAt = 0;
const chosen = [];
for (const slot of order) {
  if (slot.start < freeAt) continue;
  chosen.push(slot.label);
  freeAt = slot.end;
}
console.log(chosen.join(' '));
