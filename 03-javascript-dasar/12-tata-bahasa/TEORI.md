# 03.12 — Baca tata bahasa dan makna ekspresi

**Tujuan** · Bedakan simbol, kata kunci, nama, dan nilai, lalu prediksi urutan evaluasi.

**Prasyarat** · [03.11 — Kelompokkan properti dalam object](../11-object/TEORI.md). Contoh mengulang operator dari [03.05](../05-operator/TEORI.md).

[Pembanding JavaScript](01-contoh-prioritas.js) · [Berkas diagnosis](02-debug-prioritas.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

Kita akan menghitung nilai tiga paket, masing-masing berisi barang dan kemasan. Grammar atau tata bahasa menentukan bentuk ekspresi yang bisa dibaca parser. Parser mengelompokkan token, yaitu unit seperti kata kunci, angka, nama, dan simbol, menjadi struktur. Semantik menentukan apa yang dilakukan struktur itu. Dua ekspresi bisa sama-sama diterima parser tetapi mengatur biaya yang berbeda.

`const total = (unitPrice + packingFee) * quantity;` adalah sebuah deklarasi. Sisi kanan `=` menghasilkan nilai untuk diikat ke nama `total`. Dalam contoh, `+` dan `*` mengolah number. Perkalian memiliki prioritas lebih tinggi daripada penjumlahan bila tidak ada pengelompokan. Spasi umumnya membantu keterbacaan di sini. Menghapus spasi antara `const` dan nama dapat menyatukan token dan mengubah maknanya. Program sah dibaca dulu, kemudian statement dijalankan.

Salah satu cara menggambarkan hasil parsing adalah *abstract syntax tree* atau AST. Buat simpul perkalian sebagai induk. Anak kirinya adalah simpul penjumlahan dengan dua nama di bawahnya, dan anak kanannya adalah `quantity`. Kurung menentukan bentuk pohon itu. Gambarkan apa yang berubah jika kurung dihapus. Pohon ini membantu menjelaskan struktur yang dievaluasi tanpa harus memakai alat parser tersendiri.

## Baca pengelompokan sebelum menghitung

Untuk data 1200, 3, dan 300, aturan biaya per unit menggabungkan 1200 dan 300 dahulu, kemudian mengalikan 1500 dengan 3. Aturan biaya per pesanan mengalikan 1200 dengan 3 dahulu, lalu menambahkan 300 satu kali. Kedua struktur bisa dipahami parser. Yang membedakan hasilnya adalah pengelompokan serta arti bisnis.

Gambar pohon dengan operator terluar di puncak. Pada per unit, puncaknya perkalian. Pada per pesanan, puncaknya penjumlahan. Ketika hasil meleset tanpa error sintaks, bandingkan pohon ekspresi dengan aturan bisnis sebelum mengganti angka.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/12-tata-bahasa` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/12-tata-bahasa/percobaan-saya.js`.

1. Ketik tiga deklarasi `const` untuk `unitPrice = 1200`, `packingFee = 300`, dan `quantity = 3`. Tandai nama, operator assignment, literal, dan akhir statement.
2. Ketik `const total = (unitPrice + packingFee) * quantity;` lalu `console.log(total);`. Baca urutannya dari ekspresi di dalam kurung, perkalian, penyimpanan hasil, dan tampilan. Prediksi hasil jika kemasan dikenakan per unit.
3. Ubah pengelompokan supaya kemasan dikenakan satu kali per pesanan. Untuk pengujian dengan jumlah 0, tentukan dulu apakah aturan baru mengenakan biaya pada pesanan kosong. Gunakan data awal dan tampilan pembanding.

## Baca simbol dan lacak evaluasi

| Bagian | Peran |
| --- | --- |
| `const` | Kata kunci deklarasi |
| `unitPrice` | Identifier atau nama pengenal |
| `1200` | Literal angka yang ditulis langsung |
| `(unitPrice + packingFee)` | Ekspresi dalam kelompok |
| `*` | Operator perkalian |
| `;` | Penutup deklarasi eksplisit |
| `console.log(total);` | Statement ekspresi dengan efek mencetak ke terminal |

| Langkah | Nilai |
| --- | --- |
| Harga dan biaya | 1200 dan 300 |
| Evaluasi dalam kurung | 1500 |
| Evaluasi perkalian dengan 3 | 4500 |
| Simpan dan cetak | 4500 |

Prediksi hasil setelah tanda kurung dihapus. Tentukan apakah perubahannya menghasilkan syntax error atau mengubah arti. Catat jawaban sebelum menjalankan contoh dari akar repositori.

```sh
node 03-javascript-dasar/12-tata-bahasa/01-contoh-prioritas.js
```

<details>
<summary>Periksa output setelah membuat prediksi</summary>

```text
4500
```

</details>

## Praktik terbimbing

Baca contoh, lalu pada berkas percobaanmu ubah `quantity` menjadi nol. Coba dengan dan tanpa kurung. Sebutkan aturan bisnis yang dipenuhi masing-masing hasil.

## Latihan mandiri

Di `mandiri-saya.js`, tulis fungsi `estimateTotal(unitPrice, quantity, packingFee)` untuk biaya kemasan per unit. Semua input bilangan bulat nonnegatif maksimal satu juta. Untuk 1200, 3, dan 300, hasilnya 4500. Kuantitas 0 menghasilkan 0. Buat variasi biaya per pesanan yang sudah dibuat dan uji dengan jumlah positif yang sama. Jelaskan peran kurung dalam mengubah makna.

Jalankan `node 03-javascript-dasar/12-tata-bahasa/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

### Cek keluaran dari berkasmu

Cetak hasil per unit untuk kuantitas 3 dan 0, lalu hasil variasi per pesanan untuk kuantitas 3. Harapannya `4500`, `0`, dan `3900` pada tiga baris. Buat jejak pengelompokan sebelum menguji.

Dari akar akademi, jalankan pemeriksaan terhadap `mandiri-saya.js` yang kamu buat.

~~~sh
node 03-javascript-dasar/uji-latihan.mjs 03.12
~~~

## Debugging

Jalankan `node 03-javascript-dasar/12-tata-bahasa/02-debug-prioritas.js`. Gejalanya total 2100. Kode tetap berjalan. Tandai subekspresi yang dihitung pertama dan tunjukkan mengapa aturan biaya per unit tidak terpenuhi. Perbaiki dalam file debug dan uji kasus tiga unit dan nol unit.

## Bukti penguasaan

Tandai contoh satu kata kunci, dua identifier, satu literal, sebuah operator, satu expression, dan satu statement. Jelaskan perbedaan hasil dua aturan biaya dan buat tes kasus nol untuk program variasimu. Catat output, penjelasan, tingkat bantuan, dan tes di [jurnal](../../30-progres-belajar/JURNAL.md).

**Penerapan** · Pembulatan dan satuan rupiah menjadi keputusan eksplisit ketika rumus harga dipindah ke toko daring.

**Remedial** · Ulangi tabel telusur pada satu input dan ubah hanya satu bagian kode. Jika masih buntu, minta [petunjuk konseptual](../../30-progres-belajar/TUTOR.md).

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Lengkapi `estimateTotal(unitPrice, quantity, packingFee)` untuk biaya kemasan per unit. Semua input merupakan bilangan bulat dari nol sampai sejuta rupiah atau unit sesuai parameternya. Kembalikan angka dan biarkan pemanggil menentukan cara menampilkan. Setelah lulus, buat berkas kosong dan tulis sendiri program satu fungsi yang memakai biaya kemasan per pesanan.

```sh
node --test 03-javascript-dasar/12-tata-bahasa/uji.test.mjs
```

Simpan perubahan sebelum menguji lagi. Tes pada starter kosong diharapkan gagal.

</details>

**Langkah berikutnya** · [03.13 — Pilih aksi dari beberapa kode tetap](../13-pilihan-switch/TEORI.md).

**Rujukan** · [R44](../../.internal/research/REFERENSI.md#r44), [R12](../../.internal/research/REFERENSI.md#r12).
