# 05.14 — Amati retensi data di JavaScript

**Tujuan** · Lacak referensi yang mempertahankan data dan ukur pertumbuhan riwayat dengan bukti yang stabil.

**Prasyarat** · [05.13](../13-teks-dan-angka/TEORI.md), [05.04 — Closure](../04-scope-dan-closure/TEORI.md), dan [02.02 — Proses dan memori](../../02-komputer-dan-terminal/02-proses-dan-memori/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Tutorial kecil — Ukur jumlah entri yang disimpan

Buat `retensi-saya.mjs` di `05-javascript-lanjutan/14-retensi-dan-memori`. Simpan dan jalankan `node 05-javascript-lanjutan/14-retensi-dan-memori/retensi-saya.mjs` dari akar akademi setiap kali menguji satu perubahan.

Rancang riwayat untuk menyimpan dua ID terakhir. Buat daftar kosong, tambahkan data satu demi satu, lalu catat panjang setelah setiap operasi.

```js
const history = [];
for (const id of ["A", "B", "C"]) {
  history.push(id);
  if (history.length > 2) history.shift();
  console.log(JSON.stringify(history));
}
```

Keluaran `["A"]`, `["A","B"]`, lalu `["B","C"]`. `shift()` menghapus entri terawal. Jalankan salinan tanpa baris `shift` dan periksa selisih setelah C. Isi riwayat dengan nol batas, ambil snapshot memakai spread, dan uji apa yang berubah ketika pemanggil memodifikasi salinan. Untuk pengukuran tambahan bandingkan `process.memoryUsage().heapUsed` sebelum dan sesudah beban dengan jumlah entri yang diketahui. Gunakan pengamatan itu sebagai sampel, dan jadikan jumlah entri sebagai syarat tes deterministik.

## Pahami dan telusuri

Sebuah layar operator menyimpan beberapa bacaan terakhir. Jika array tetap dapat dijangkau dan setiap bacaan terus dimasukkan, referensi dalam array akan mempertahankan bacaan lama. V8 mengidentifikasi objek yang dapat dijangkau dari akar, misalnya dari panggilan aktif atau data global runtime. Objek yang sudah tidak dapat dijangkau bisa dibersihkan oleh *garbage collector*. Sampel ukuran heap bergantung pada keadaan proses serta waktu pengambilan sampel. Uji dahulu jumlah data yang disimpan oleh kode, lalu pakai angka heap sebagai pengamatan tambahan.

Pada `retained.push({ id })`, `push` memasukkan satu objek ke akhir array. `{ id }` menyingkat `{ id: id }`. `retained.length` membaca banyak entri saat itu. Pada `memoryUsage().heapUsed`, fungsi bawaan Node memberi sampel memori dan titik memilih heap yang dipakai saat sampel diambil. Bandingkan kembali dengan RSS di sesi 02.02.

| Langkah | `id` | Sebelum push | Sesudah push | Data terjangkau lewat array |
| --- | --- | --- | --- | --- |
| Iterasi pertama | 1 | 0 | 1 | 1 |
| Iterasi kedua | 2 | 1 | 2 | 1 dan 2 |
| Iterasi ketiga | 3 | 2 | 3 | 1, 2, dan 3 |

Prediksi jumlah entri jika bagian `push` dilewati ketika id bernilai 2. Prediksi apakah jumlah byte heap harus turun dengan proporsi yang sama.

```sh
node 05-javascript-lanjutan/14-retensi-dan-memori/contoh.mjs
```

<details>
<summary>Periksa keluaran</summary>

```text
Entri tersimpan: 3
Heap terukur: true
```

</details>

## Praktik terbimbing

Pada salinan contoh, tampilkan angka `heapUsed` dalam byte. Bandingkan tiga entri dengan 300 entri dalam beberapa proses. Catat jumlah entri dan angka heap secara terpisah. Jelaskan mengapa satu kali pengukuran belum cukup untuk menyimpulkan kebocoran memori.

## Latihan mandiri

Implementasikan `createHistory(limit)`. Limit adalah bilangan bulat dari 0 sampai 20. Fungsi mengembalikan object dengan `record(id)` untuk mencatat satu string ID fiktif dan `snapshot()` untuk membaca salinan array. Pertahankan paling banyak `limit` entri paling baru dalam urutan pencatatan dan izinkan duplikat. Pada batas nol hasil selalu kosong. Pastikan dua riwayat berdiri sendiri dan perubahan terhadap hasil snapshot tidak mengubah riwayat.

```sh
node --test 05-javascript-lanjutan/14-retensi-dan-memori/uji.test.mjs
```

## Praktikum — Buktikan batas dari API publik

Isi riwayat kapasitas 3 dengan `A`, `B`, `A`, dan `C`. Prediksi snapshot di setiap tahap. Snapshot terakhir berisi `B`, `A`, dan `C`. Mutasi snapshot itu lalu minta lagi dan periksa bahwa data store bertahan. Uji dua riwayat, kapasitas 0, serta banyak penambahan.

Dalam variasi, pertahankan hanya ID unik terbaru. Putuskan apakah mencatat ID lama memindahkannya ke akhir. Uji perilakunya. Bandingkan jumlah entri dari API dengan heap proses. Heap juga dipengaruhi garbage collection serta data lain, jadi gunakan beberapa siklus beban sejenis untuk menyelidiki kebocoran.

## Debugging dan evaluasi

Jalankan `node 05-javascript-lanjutan/14-retensi-dan-memori/debug.mjs`. Log menampilkan tiga entri ketika hanya dua entri terakhir dibutuhkan. Telusuri kapan panjang melewati batas. Pada salinan file, perbaiki langkah penyimpanan dan uji batas dua, satu, dan nol.

Tunjukkan kasus input kosong, batas terlampaui, dan snapshot yang diubah pemanggil. Gambar panah dari dua pemanggil menuju data yang masih bisa dijangkau. Untuk remedial, jejak array satu entri tanpa melihat angka heap.

**Langkah berikutnya** · [Mini Project — Batasi riwayat kunjungan](../15-mini-project-riwayat.md).

**Rujukan** · [R22](../../.internal/research/REFERENSI.md#r22), [R94](../../.internal/research/REFERENSI.md#r94).
