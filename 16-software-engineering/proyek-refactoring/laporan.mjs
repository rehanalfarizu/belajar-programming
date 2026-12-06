// Kode awal laboratorium refactoring. Pertahankan perilaku laporan selama perbaikan.
const a = [
  { name: 'Buku', stock: 3, minimum: 4 },
  { name: 'Pensil', stock: 4, minimum: 4 },
];
const b = [
  { name: 'Kertas', stock: 0, minimum: 2 },
  { name: 'Map', stock: 5, minimum: 2 },
];

for (let i = 0; i < a.length; i = i + 1) {
  if (a[i].stock < a[i].minimum) {
    console.log('Rak depan | ' + a[i].name + ' | Pesan ulang');
  } else {
    console.log('Rak depan | ' + a[i].name + ' | Cukup');
  }
}
for (let i = 0; i < b.length; i = i + 1) {
  if (b[i].stock < b[i].minimum) {
    console.log('Rak belakang | ' + b[i].name + ' | Pesan ulang');
  } else {
    console.log('Rak belakang | ' + b[i].name + ' | Cukup');
  }
}
