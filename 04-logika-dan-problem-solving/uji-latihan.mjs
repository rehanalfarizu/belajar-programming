import { ujiKeluaranPelajar } from '../.internal/scripts/uji-keluaran-pelajar.mjs';

const expectations = new Map([
  ['04.01', ['4500', '4000']],
  ['04.02', ['2000', '0', '0', '0']],
  ['04.03', ['2', '0', '1']],
]);

ujiKeluaranPelajar(expectations, 'Gunakan nomor sesi 04.01, 04.02, atau 04.03.');
