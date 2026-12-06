const items = [
  { name: 'Buku', stock: 2 },
  { name: 'Pensil', stock: 0 },
  { name: 'Map', stock: 1 },
];
const available = items.filter((item) => item.stock > 0);
const names = available.map((item) => item.name);
console.log(JSON.stringify(names));
