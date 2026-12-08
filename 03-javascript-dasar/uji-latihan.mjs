import { ujiKeluaranPelajar } from '../.internal/scripts/uji-keluaran-pelajar.mjs';

const expectations = new Map([
  ['03.01', ['Pendaftaran dibuka.', 'Ambil nomor.']],
  ['03.02', ['string', 'number', 'boolean', 'null', 'undefined']],
  ['03.04', ['20', 'number', 'true']],
  ['03.05', ['7000', 'true']],
  ['03.06', ['Panas']],
  ['03.07', ['12']],
  ['03.08', ['3', '12']],
  ['03.09', ['15', '0', '4']],
  ['03.10', ['4000', '0', '1500']],
  ['03.11', ['6400', '0']],
  ['03.12', ['4500', '0', '3900']],
  ['03.13', ['Masukkan rak', 'Kirim petugas', 'Belum dikenal', 'Belum dikenal']],
]);

ujiKeluaranPelajar(expectations, 'Gunakan nomor sesi 03.01, 03.02, atau 03.04–03.13. Sesi 03.03 punya tes sendiri.');
