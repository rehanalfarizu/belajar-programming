# 04 — Tulis tes untuk batas aturan

**Tujuan** · Buat satu tes otomatis yang menentukan kelulusan fungsi secara mandiri.

**Prasyarat** · [Paket lokal](03-paket-lokal.md) dan [pemeriksaan sederhana 03](../../03-javascript-dasar/14-pemeriksaan-perilaku.md).

## Bangun satu tes dahulu

Masalahnya adalah pelajar ingin mengetahui jumlah pemeriksaan yang lulus atau gagal dan menjalankannya secara konsisten. *Test runner* menjalankan fungsi uji dan mencatat hasil. `node:test` dan `node:assert/strict` tersedia bawaan Node.

Buat `modul-saya/aturan.test.mjs` dalam folder sesi. Ketik impor, lalu satu tes.

```js
import { test } from 'node:test';
import { strictEqual } from 'node:assert/strict';
import { isLowStock } from './aturan.mjs';

test('stok tepat ambang', function () {
  strictEqual(isLowStock(4, 4), false);
});
```

`test` menerima nama kasus dan fungsi yang akan dijalankan. Fungsi tanpa nama dipakai di sini karena runner hanya perlu memanggilnya. `strictEqual` menerima hasil aktual di kiri dan harapan di kanan, lalu melempar kesalahan pada perbedaan. Nilai `false` pada kasus batas merupakan bagian kontrak.

Jalankan dari akar akademi.

```sh
node --test 05-javascript-lanjutan/01-batas-modul/modul-saya/aturan.test.mjs
```

Harapannya `pass 1` dan `fail 0` dalam ringkasan, dengan nomor atau waktu yang bisa berbeda. Ubah sementara pembanding produksi menjadi `<=`. Tulis prediksi sebelum mengulang. Runner kini menandai kasus gagal. Pulihkan `<`, jalankan ulang, lalu tambahkan tes untuk `(3, 4)` dan `(0, 0)`. Periksa seluruh hasil.

## Tugas mandiri

Petugas gudang lain perlu menandai stok **tepat** pada ambang agar bisa menyiapkan pesanan berikutnya. Buat `batas-saya.mjs` serta `batas-saya.test.mjs` di folder `modul-saya`. Buat satu fungsi bernama pilihanmu yang mengembalikan Boolean dari dua bilangan bulat nonnegatif. Untuk 4 dan 4 hasil `true`, sedangkan 3 dan 4 serta 5 dan 4 harus `false`. Uji juga 0 dan 0. Berkas aturan mengembalikan nilai ke konsumen. Gunakan tes sebagai konsumen. Jalankan `node --test 05-javascript-lanjutan/01-batas-modul/modul-saya/batas-saya.test.mjs`. Catat satu kasus yang bisa membedakan aturan baru dan aturan tutorial. Jelaskan arah ketergantungan.

**Langkah berikutnya** · [Ringkas dan lanjutkan sesi 05.01](TEORI.md#periksa-pemahaman).
