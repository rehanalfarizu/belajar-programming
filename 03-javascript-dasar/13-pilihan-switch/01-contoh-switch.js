const code = 'pickup';
let label;
switch (code) {
  case 'courier':
    label = 'Kirim';
    break;
  case 'pickup':
    label = 'Ambil';
    break;
  default:
    label = 'Tidak dikenal';
}
console.log(label);
