# 03.02 — Kenali teks, angka, dan kondisi

**Tujuan** · Bedakan string, number, boolean, null, dan undefined dari cara nilai itu ditulis dan dipakai.

**Prasyarat** · [03.01 — Gabungkan dua instruksi tampilan](../01-halo-dunia/TEORI.md).

[Pembanding JavaScript](01-contoh-nilai.js) · [Berkas diagnosis](02-debug-nilai.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

Literal adalah nilai yang ditulis langsung. `"7"` adalah string, `7` adalah number, dan `true` serta `false` adalah boolean, yaitu nilai benar atau salah. `null` sering dipakai untuk menunjukkan ketiadaan yang disengaja. `undefined` juga menyatakan ketiadaan dan sering muncul ketika nilai belum tersedia, misalnya ketika membaca elemen array di posisi yang belum ada. Tidak satu pun dari dua nilai ketiadaan itu sama dengan string kosong.

Bayangkan formulir. Nama ditulis sebagai teks, jumlah barang sebagai angka, dan status pesanan sebagai ya atau tidak. Output terminal bisa membuat `"7"` dan `7` terlihat sama. Operator `typeof` ditulis sebelum nilai dan menghasilkan nama tipe dalam bentuk string. Dalam `console.log(typeof "7")`, JavaScript mengevaluasi `typeof "7"` dahulu, lalu mencetak hasil `string`. Sebagai perilaku historis, `typeof null` menghasilkan `"object"`, meski `null` adalah nilai primitif. Simpan perbandingan nilai langsung untuk sesi operator.

## Bentuk yang terlihat dan nilai yang dipakai

Tipe menjawab operasi apa yang masuk akal bagi suatu nilai. Kode rak seperti `"0042"` perlu mempertahankan nol di depan. Menyimpannya sebagai number dapat menghilangkan bagian identitas itu. Jumlah barang cocok sebagai number jika akan dihitung. Bila ada status, pilih Boolean untuk keputusan ya atau tidak, lalu tetapkan arti tersendiri bagi data yang belum tersedia.

| Keadaan | Contoh yang sesuai | Alasan |
| --- | --- | --- |
| Isian tersedia, tanpa isi | `""` | Nilainya string dengan panjang nol. |
| Keputusan sudah ditetapkan | `false` | Nilainya Boolean dan menyatakan keputusan salah. |
| Tidak berlaku menurut kontrak | `null` | Pengirim sengaja menyampaikan ketiadaan. |
| Nilai belum diberikan | `undefined` | Program belum mendapat nilai dari tempat yang dibaca. |

Bentuk keluaran terminal membantu pengamatan awal. `typeof` memberi informasi tambahan, dan kontrak data menjelaskan arti nilai. Uji `typeof null` sebagai kasus khusus. Jelaskan mengapa satu hasil operator saja belum cukup untuk menafsirkan keputusan bisnis.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/02-nilai-dan-tipe` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/02-nilai-dan-tipe/percobaan-saya.js`.

1. Tunjukkan dua cara menyimpan informasi angka. Ketik `console.log("7");` lalu `console.log(7);`. Simpan dan jalankan. Kedua baris tampak sama pada tampilan biasa. Kutip menentukan bahwa nilai pertama adalah string.
2. Tambah `console.log(typeof "7");`. `typeof` membaca jenis nilai di sebelah kanan. Prediksi perbedaan jika kutip dilepas. Ketik `console.log(typeof true);` untuk menguji jenis nilai benar/salah. Kata `true` merupakan nilai Boolean tanpa kutip.
3. Tambah `console.log(null);` dan `console.log(undefined);` untuk melihat dua bentuk ketiadaan nilai. `null` dapat menyatakan kosong secara sengaja, dan `undefined` dihasilkan antara lain saat nilai belum diberikan. Bandingkan dengan teks `"null"` memakai `typeof` jika ingin membedakan tipe.

## Baca kode dan prediksi

| Nilai | Bentuk di kode | Hasil pertama | Penjelasan |
| --- | --- | --- | --- |
| teks tujuh | `"7"` | `7` | Console menampilkan isi string |
| angka tujuh | `7` | `7` | Console menampilkan angka |
| tipe | `typeof "7"` | `string` | Tipe ikut membedakan makna |

Prediksi setiap baris, termasuk tipe boolean dan tampilan dua nilai ketiadaan. Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 03-javascript-dasar/02-nilai-dan-tipe/01-contoh-nilai.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
7
7
string
boolean
null
undefined
```

</details>

## Praktik terbimbing

Ubah `"7"` menjadi `7` pada pemanggilan `typeof` di salinanmu dan jalankan ulang. Tulis perbedaan sebelum memulihkan contoh.

## Latihan mandiri

Operator perlu membaca jenis tiga nilai dari formulir fiktif. Gunakan `"42"`, `42`, dan `false`. Cetak `string`, `number`, `boolean` dari pemeriksaan tipe dalam urutan itu, lalu tampilkan `null` dan `undefined` pada dua baris tersendiri. Kerjakan di `mandiri-saya.js`. Uji varian string kosong `""`; jelaskan mengapa tetap bertipe string dan apa yang berubah bila memakai `"false"`.

Jalankan `node 03-javascript-dasar/02-nilai-dan-tipe/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

### Cek keluaran dari berkasmu

Gunakan data formulir awal. Harapannya `string`, `number`, `boolean`, `null`, dan `undefined`, masing-masing satu baris. Periksa variasi string kosong secara manual dan catat perbedaan antara nilai dan tipe.

Dari akar akademi, jalankan pemeriksaan terhadap `mandiri-saya.js` yang kamu buat.

~~~sh
node 03-javascript-dasar/uji-latihan.mjs 03.02
~~~

## Debugging

Jalankan `node 03-javascript-dasar/02-nilai-dan-tipe/02-debug-nilai.js` untuk mengamati gejala awal. Jelaskan mengapa kode merekam `false` sebagai string. Ganti input dengan boolean dan verifikasi baris hasil tipe menjadi `boolean`. Jika terminal hanya menampilkan `false`, periksa apakah pemanggilan menyertakan `typeof`.

## Periksa pemahaman

**Tantangan** · Prediksi keluaran `typeof ""` dan `typeof undefined`, lalu jelaskan perbedaannya.

**Refleksi** · Mengapa status yang belum diketahui tidak seharusnya otomatis dianggap salah?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Untuk setiap pemanggilan, salin dulu literal, tulis jenisnya, kemudian tulis bentuk keluarannya. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Cetak tipe dari `"42"`, `42`, dan `false`, tiap hasil pada baris sendiri sesuai urutan. Cetak `null` dan `undefined` pada dua baris berikutnya. Gunakan literal dan `typeof` sesuai kebutuhan. Jalankan `node 03-javascript-dasar/02-nilai-dan-tipe/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/02-nilai-dan-tipe/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [03.03 — Simpan nilai dengan let dan const](../03-variabel/TEORI.md).

**Rujukan** · [R08](../../.internal/research/REFERENSI.md#r08), [R09](../../.internal/research/REFERENSI.md#r09).
