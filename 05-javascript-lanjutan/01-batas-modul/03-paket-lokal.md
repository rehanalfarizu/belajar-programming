# 03 — Pasang dependensi lokal yang bisa diulang

**Tujuan** · Pakai modul melalui nama paket dan kenali `package.json`, `package-lock.json`, serta `node_modules`.

**Prasyarat** · [Format modul](02-format-modul.md). Pastikan `npm --version` berjalan. `npm` adalah program pengelola paket. Jika shell tidak menemukannya, pakai cara memeriksa lokasi dan perintah dari Modul 01. Pada macOS, `PATH` adalah variabel lingkungan berisi daftar folder tempat shell mencari program yang dipanggil dengan nama. Runtime seperti Node memakai mesin JavaScript yang dapat menafsirkan atau mengompilasi instruksi saat eksekusi.

## Siapkan pemasok dan konsumen

Modul lokal sudah berguna saat dua berkas ada dalam satu program. Paket berguna saat proyek lain perlu memakai aturan yang sama dengan metadata dan bentuk pemasangan yang jelas. Ada biaya versi, audit sumber, pemasangan, dan pemeliharaan. Pakai dua folder buatanmu, sehingga seluruh sumber dapat kamu baca.

Buat `paket-saya/label-lokal` dan `paket-saya/program` di folder sesi. Di `label-lokal/aturan.mjs`, gunakan `aturan.mjs` milikmu dari tutorial pertama. Ketik `label-lokal/package.json`:

```json
{
  "name": "label-lokal",
  "version": "1.0.0",
  "type": "module",
  "exports": "./aturan.mjs"
}
```

Nama mengidentifikasi paket saat diimpor. `version` berisi versi paket. `exports` menyatakan titik masuk yang boleh dipakai konsumen dari nama paket. Di `program/package.json`, ketik manifest berikut.

```json
{
  "name": "praktik-paket-lokal",
  "version": "1.0.0",
  "private": true,
  "type": "module"
}
```

`private` meminta npm menolak publikasi paket latihan ini. Di `program/tampilan.js`, ketik:

```js
import { isLowStock } from 'label-lokal';

console.log(isLowStock(3, 4));
console.log(isLowStock(4, 4));
```

Rujukan tanpa `./` adalah nama paket. Jalankan `node tampilan.js` dari folder `program` sebelum pemasangan. Prediksi dan periksa `ERR_MODULE_NOT_FOUND`.

## Pasang dan periksa

Di terminal dari akar akademi, jalankan langkah ini.

```sh
cd 05-javascript-lanjutan/01-batas-modul/paket-saya/program
npm install --offline --no-audit --no-fund --ignore-scripts --install-links ../label-lokal
node tampilan.js
```

`../label-lokal` adalah folder pemasok. `--install-links` memasang salinan paket dari path lokal untuk latihan ini. `--offline` membatasi sumber ke data lokal, `--no-audit` dan `--no-fund` melewati laporan tambahan, dan `--ignore-scripts` melewati skrip pemasangan paket. Yang dituju adalah pemahaman pemasangan, lookup, dan berkas hasil.

Periksa `program/package.json`, yang sekarang memiliki `dependencies`. `package-lock.json` mencatat resolusi pemasangan dan `node_modules` menyimpan modul terpasang. Workspace menyembunyikan `node_modules` dari Explorer. `ls node_modules` di folder `program` menunjukkan `label-lokal`. Baca alurnya dari `import` ke paket terpasang, ke ekspor fungsi, lalu ke `true` dan `false`.

**Praktik** · Ubah sementara nama paket di `tampilan.js` dan ramalkan perbedaannya dengan ejaan nama ekspor. Pulihkan dan jalankan ulang. Jelaskan kapan memakai berkas relatif, kapan memakai paket, dan apa yang perlu diperiksa sebelum memasang paket lain.

**Langkah berikutnya** · [04 — Tulis tes dengan Node.js](04-tes-modul.md).
