# 01 — Bentuk batas antara aturan dan tampilan

**Tujuan** · Pindahkan satu fungsi ke berkas lain dan pertahankan hasil.

**Prasyarat** · Kamu bisa menulis fungsi dan memeriksa hasilnya setelah [Modul 04](../../04-logika-dan-problem-solving/05-final-project.md).

## Dari satu berkas ke dua berkas

Petugas ingin tahu kapan stok kurang. Masukan berupa stok dan ambang nonnegatif. Aturannya “stok perlu ditambah jika stok lebih kecil daripada ambang”. Mulai dengan satu fungsi dalam satu berkas. Pisahkan aturan ketika tampilan dan pemeriksaan perlu memanggilnya secara terpisah.

Buat folder `modul-saya` di `05-javascript-lanjutan/01-batas-modul` dan berkas `tampilan.js` di dalamnya. Ketik satu bagian, simpan, dan jalankan.

```js
function isLowStock(stock, minimum) {
  return stock < minimum;
}

console.log(isLowStock(3, 4));
console.log(isLowStock(4, 4));
```

Jalankan `node 05-javascript-lanjutan/01-batas-modul/modul-saya/tampilan.js` dari akar akademi. Prediksi dan cocokkan `true` lalu `false`. Lacak nilai 3 masuk ke `stock`, 4 ke `minimum`, dan hasil perbandingan keluar ke pemanggil.

## Nyatakan antarmuka

Buat `aturan.mjs` di folder yang sama. Ketik fungsi yang tadi dengan awalan `export`.

```js
export function isLowStock(stock, minimum) {
  return stock < minimum;
}
```

`export` menyatakan nama yang bisa diambil dari berkas lain. `.mjs` menandai berkas sebagai ECMAScript Module (ESM). Simpan. Jalankan berkas ini sendiri. Kamu akan melihat prompt kembali karena berkas memberikan definisi fungsi dan fungsi belum dipanggil.

Buat `tampilan.mjs` dari berkas kosong di folder yang sama. Ketik baris impor dan dua pemanggilan.

```js
import { isLowStock } from './aturan.mjs';

console.log(isLowStock(3, 4));
console.log(isLowStock(4, 4));
```

Kurung kurawal pada `import` memilih ekspor bernama. `from` menyebut berkas sumber. `./` berarti folder berkas yang mengimpor. Node ESM memerlukan ekstensi untuk rujukan berkas relatif ini. Jalankan `node 05-javascript-lanjutan/01-batas-modul/modul-saya/tampilan.mjs` dari akar dan cocokkan dua keluaran dengan program satu berkas.

| Langkah | Yang terjadi | Hasil |
| --- | --- | --- |
| 1 | Node menemukan `tampilan.mjs` dan menelusuri `./aturan.mjs`. | Nama ekspor tersedia bagi pemanggil. |
| 2 | Pemanggil memberikan 3 dan 4. | `true`. |
| 3 | Pemanggil memberikan 4 dan 4. | `false`. |

Ubah tampilan agar memberi label per hasil, tetapi biarkan `aturan.mjs` tetap menghasilkan Boolean. Salah-ejakan nama impor di salinan dan jalankan. Perbaiki dari pesan yang menyebut ekspor. Uji juga gejala nama berkas salah dan cocokkan dengan `ERR_MODULE_NOT_FOUND`. Simpan jejak dari pemanggil ke aturan. Untuk praktik kecil, uji masukan stok lebih tinggi dari ambang dan jelaskan kapan satu berkas lebih mudah dipelihara.

**Langkah berikutnya** · [02 — Bandingkan format modul](02-format-modul.md).
