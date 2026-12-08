const hargaLembar = 1200;
const jumlahLembar = 6;
const biayaMap = 1500;
const anggaran = 8700;

const biayaLembar = hargaLembar * jumlahLembar;
const totalBiaya = biayaLembar + biayaMap;
const cukupAnggaran = totalBiaya <= anggaran;

console.log(biayaLembar);
console.log(totalBiaya);
console.log(cukupAnggaran);