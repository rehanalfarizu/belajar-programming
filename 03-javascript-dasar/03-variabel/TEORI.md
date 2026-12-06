# 03.03 — Simpan nilai dengan let dan const

**Tujuan** · Lacak pembacaan dan perubahan nilai, lalu pilih let atau const sesuai kebutuhan.

**Prasyarat** · [03.02 — Kenali teks, angka, dan kondisi](../02-nilai-dan-tipe/TEORI.md).

[Pembanding JavaScript](01-contoh-stok.js) · [Berkas diagnosis](02-debug-stok.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

Variabel adalah nama yang terikat pada nilai. Deklarasi membuat nama. Inisialisasi memberi nilai awal. Assignment mengganti nilai yang dirujuk oleh nama. Gunakan `const` jika nama tidak akan diberi nilai baru dan `let` jika perlu menggantinya. Tanda `=` di assignment dipahami sebagai “hitung sisi kanan lalu simpan hasilnya ke nama di kiri”.

`const` dan `let` adalah keyword atau kata yang memiliki peran dalam tata bahasa JavaScript. `stock` merupakan identifier. Nama itu peka huruf besar-kecil, jadi `stock` dan `Stock` berbeda. Nama yang dipakai untuk satu variabel sebaiknya menunjukkan isinya.

Bayangkan sebuah papan catatan dengan kolom bernama `stock`. Mengganti angka pada kolom itu tidak mengubah nama kolomnya. Nilai lama bisa digunakan saat menghitung nilai baru. `const` menjaga ikatan nama. Pembahasan tentang isi objek akan menunjukkan bahwa properti sebuah objek masih dapat berubah.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/03-variabel` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/03-variabel/percobaan-saya.js`.

1. Nama barang akan tetap dan stok bisa bertambah. Ketik `const productName = "Buku";` dan `let stock = 4;`. Kata kunci mendeklarasikan nama. `=` memberikan nilai awal. Tambah `console.log(stock);` dan periksa angka 4.
2. Ketik `stock = stock + 1;`. Baca sisi kanan lebih dulu. Nilai lama 4 ditambah 1, lalu hasil 5 disimpan kembali. Tambah `console.log(productName);` dan `console.log(stock);`. Prediksi tiga barisnya.
3. Uji ulang dari nilai awal nol. Jalankan, lalu kembalikan ke 4. Bandingkan perilaku jika kamu mencoba memberi nilai baru kepada nama yang dideklarasikan dengan `const`.

## Baca kode dan prediksi

| Langkah | `productName` | `stock` | Output |
| --- | --- | --- | --- |
| Deklarasi dua nama | Buku | 4 | — |
| Cetak stok | Buku | 4 | 4 |
| Assignment tambah satu | Buku | 5 | — |
| Cetak nama dan stok | Buku | 5 | Buku, 5 |

Berapa kali stok berubah? Apa hasil jika baris cetak pertama dipindahkan setelah assignment? Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 03-javascript-dasar/03-variabel/01-contoh-stok.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
4
Buku
5
```

</details>

## Praktik terbimbing

Ubah nilai awal menjadi `0` dan ulangi tabel jejak. Simpan, jalankan, lalu pulihkan contoh.

## Latihan mandiri

Penjaga gudang mencatat `Pensil`, stok masuk 8, lalu barang keluar 3. Buat `mandiri-saya.js`. Cetak nama, stok awal, dan stok akhir pada tiga baris. Gunakan `const` untuk nama dan `let` untuk stok. Untuk stok awal 3, angka akhir harus 0. Catat nilai sebelum dan sesudah assignment. Data latihan berisi stok awal minimal 3.

Jalankan `node 03-javascript-dasar/03-variabel/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

## Debugging

Jalankan `node 03-javascript-dasar/03-variabel/02-debug-stok.js` untuk mengamati gejala awal. Jalankan program dan temukan `TypeError` pada assignment. Jelaskan mengapa nama yang perlu berubah memiliki deklarasi yang keliru. Perbaiki deklarasinya dan periksa nilai terakhir. Periksa juga huruf besar-kecil nama ketika melihat `ReferenceError`.

## Periksa pemahaman

**Tantangan** · Bandingkan dua assignment berturut-turut dengan menghitung perubahan total sekali. Kapan nilai antara perlu disimpan?

**Refleksi** · Dalam pencatatan persediaan, nilai apa yang tetap dan apa yang berubah setiap transaksi?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Untuk setiap baris, tandai deklarasi, pembacaan, assignment, atau output. Tulis kembali nilai stok setelah setiap baris. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Simpan nama produk `Pensil` dengan `const` dan jumlah awal `8` dengan `let`. Cetak nama, cetak jumlah awal, kurangi tiga, lalu cetak jumlah akhir. Output satu nilai per baris. Hitung pengurangan menggunakan nilai stok yang tersimpan. Jalankan `node 03-javascript-dasar/03-variabel/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/03-variabel/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [03.04 — Ubah teks menjadi angka dengan sengaja](../04-konversi-tipe/TEORI.md).

**Rujukan** · [R08](../../.internal/research/REFERENSI.md#r08), [R09](../../.internal/research/REFERENSI.md#r09).
