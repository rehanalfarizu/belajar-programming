const item = { name: 'Buku', stock: 5, tags: ['toko'] };
const { stock, ...details } = item;
const changed = { ...details, stock: stock - 1 };
console.log(item.stock);
console.log(changed.stock, changed.name);
