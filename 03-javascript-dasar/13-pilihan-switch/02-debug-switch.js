const code = 'pickup';
let label;
switch (code) {
  case 'pickup':
    label = 'Ambil';
  case 'courier':
    label = 'Kirim';
    break;
  default:
    label = 'Tidak dikenal';
}
console.log(label);
