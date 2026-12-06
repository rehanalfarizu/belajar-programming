# 02 — Bandingkan format modul Node.js

**Tujuan** · Jalankan kontrak fungsi yang sama dengan CommonJS dan ESM.

**Prasyarat** · [Batas aturan dan tampilan](01-bangun-modul.md).

## Tutorial kecil — Bentuk CommonJS

CommonJS adalah format modul lain yang masih dipakai paket Node.js. `.cjs` memilih CommonJS secara eksplisit. Pada folder `modul-saya`, buat `aturan.cjs`. Ketik definisi fungsi biasa, simpan, lalu tambahkan baris ekspor berikut.

```js
function isLowStock(stock, minimum) {
  return stock < minimum;
}

module.exports = { isLowStock: isLowStock };
```

Node menyediakan `module` pada CommonJS. Penugasan ke `module.exports` menetapkan nilai yang diperoleh pemanggil. Literal object memberi properti `isLowStock` yang merujuk pada fungsi.

Buat `tampilan.cjs` di folder yang sama. Ketik baris pertama, yang memuat hasil ekspor ke variabel. Cetak satu panggilan lebih dulu dan tambahkan panggilan kedua setelah hasil cocok.

```js
const aturan = require('./aturan.cjs');
console.log(aturan.isLowStock(3, 4));
console.log(aturan.isLowStock(4, 4));
```

`require(...)` memuat modul CommonJS dan mengembalikan objek ekspornya untuk kasus ini. Dari akar akademi, jalankan `node 05-javascript-lanjutan/01-batas-modul/modul-saya/tampilan.cjs`. Prediksi apa yang terjadi jika properti diganti menjadi `stockLow` pada satu berkas saja. Uji di salinanmu dan pulihkan. Kedua format memberi `true` dan `false` setelah antarmuka cocok.

## Tutorial kecil — Gunakan `.js` dalam suatu paket

Di `modul-saya`, buat `package.json` berisi:

```json
{
  "type": "module"
}
```

`package.json` adalah berkas JSON yang bisa menyatakan aturan proyek. Nama dan nilai teks di JSON memakai kutip ganda. Node membaca `"type": "module"` untuk mengartikan `.js` dalam lingkup paket sebagai ESM. Banyak proyek lain menyatakan `"type": "commonjs"`. Dalam kedua lingkup itu, `.mjs` dan `.cjs` masih memiliki makna eksplisit.

Salin `aturan.mjs` ke `aturan-paket.js` serta `tampilan.mjs` ke `tampilan-paket.js`; sesuaikan rujukan impor dalam berkas kedua ke `./aturan-paket.js`. Jalankan `node 05-javascript-lanjutan/01-batas-modul/modul-saya/tampilan-paket.js`. Prediksi gejalanya jika `"type"` diganti ke `"commonjs"` dan uji. Kembalikan `"module"`, lalu jalankan lagi. Untuk `.js` tanpa aturan paket, Node dapat mendeteksi sintaks ESM pada versi tertentu. Gunakan konfigurasi eksplisit agar makna berkas dapat dibaca dari paketnya.

Selesai jika ketiga padanan mencetak hasil sama, kamu bisa menunjukkan titik pemisahan, dan ada penjelasan mengapa salah format dan salah nama ekspor memberi gejala berbeda.

**Langkah berikutnya** · [03 — Pasang dependensi lokal](03-paket-lokal.md).
