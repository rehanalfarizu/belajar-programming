# 03.03 — Simpan nilai dengan let dan const

**Tujuan** · Jelaskan kapan nilai dibaca dan diganti, lalu pilih `let` atau `const` berdasarkan kebutuhan program.

**Prasyarat** · [03.02 — Kenali teks, angka, dan kondisi](../02-nilai-dan-tipe/TEORI.md). Kamu sudah dapat membuat berkas `.js`, menulis teks dan angka, serta melihat keluarannya di terminal.

Mulai dengan bab ini. Setelah dapat menjelaskan isi tabel jejak, kerjakan [praktikum mandiri](PRAKTIKUM.md). Gunakan [contoh stok](01-contoh-stok.js) untuk membandingkan cara kerja. [Berkas diagnosis](02-debug-stok.js) digunakan pada bagian debugging.

## Mengapa program perlu memberi nama pada nilai?

Petugas gudang perlu mencatat buku sebelum dan sesudah barang masuk. Jika program memuat angka `4` dan `5` langsung di beberapa baris, pembaca harus menebak apakah angka itu stok, batas pesanan, atau jumlah barang yang dikirim. Ketika jumlah awal berganti, beberapa angka juga bisa luput dari pembaruan. Memberi nama `stock` membuat maksud nilai terbaca. Menghitung stok akhir dari stok awal membuat perubahan data mengikuti aturan yang sama saat angka masukannya diganti.

Dalam JavaScript, variabel adalah nama yang terikat pada nilai. Bayangkan lembar stok berisi dua kolom. Kolom *nama produk* tetap berisi `Buku`. Kolom *stok saat ini* dapat diisi angka baru setelah satu transaksi. Nama kolom membantu menemukan informasi meskipun nilai di kolom stok berubah. Dalam kode, aturan apakah nama boleh diberi nilai baru dinyatakan menggunakan `const` atau `let`.

| Istilah | Apa yang terjadi |
| --- | --- |
| Deklarasi | Memperkenalkan nama dalam ruang tempat nama itu bisa dipakai. `const` dan `let` adalah kata kunci JavaScript untuk deklarasi. |
| Identifier atau pengenal | Nama untuk merujuk ke nilai, misalnya `productName` atau `stock`. Gunakan nama yang menjelaskan isi dan perhatikan kapitalisasi. |
| Inisialisasi | Memberi nilai awal. Pada contoh `let stock = 4;`, nama `stock` mulai dengan nilai `4`. |
| Pembacaan | Memakai nilai yang sedang terikat pada nama, misalnya pada `console.log(stock)`. |
| Penugasan ulang | Menghitung nilai di kanan `=`, lalu menyimpannya melalui nama yang sudah ada di kiri. |

## 1. Deklarasikan satu nilai yang tetap

**Tujuan kecil** · Tunjuk nama dan nilai pada satu deklarasi `const`.

Di Explorer VS Code, buat `percobaan-saya.js` dalam `03-javascript-dasar/03-variabel`. Jika kamu sudah pernah memakai nama itu, buat berkas percobaan baru dan pakai nama barunya pada perintah `node`. Ketik dua baris berikut dan simpan dengan **⌘S**.

~~~js
const productName = "Buku";
console.log(productName);
~~~

Baca baris pertama dari kiri ke kanan. `const` menetapkan bahwa nama di sebelahnya akan terikat pada satu nilai dan tidak diberi nilai baru. `productName` adalah pengenal. `=` menghubungkan deklarasi dengan nilai awal. `"Buku"` adalah literal string, yaitu teks yang ditulis langsung di kode. `;` menandai akhir instruksi. Pada baris kedua, tanda kurung memberi nilai `productName` sebagai argumen untuk `console.log`.

Prediksi satu baris output dan alasannya. Jalankan perintah berikut dari akar akademi di terminal VS Code.

~~~sh
node 03-javascript-dasar/03-variabel/percobaan-saya.js
~~~

Hasilnya `Buku`. JavaScript membuka kutip untuk membaca literal. Yang dicetak adalah isi teksnya. Ubah isi literal menjadi `"Spidol"`. Prediksi apa yang muncul dan apa yang terjadi pada nama `productName`, jalankan, lalu pulihkan teks awal.

## 2. Simpan keadaan yang dapat berubah

**Tujuan kecil** · Baca nilai awal dan nilai setelah satu perubahan.

Pertahankan deklarasi `productName`. Ganti bagian cetaknya dengan tiga baris berikut.

~~~js
let stock = 4;
console.log(stock);
stock = stock + 1;
~~~

Kali ini petugas menerima satu buku. Data masuknya adalah stok awal `4` dan tambahan `1`. Dalam bahasa manusia, algoritmanya adalah catat stok awal, tampilkan angka awal, hitung stok lama ditambah barang masuk, lalu simpan hasil perhitungan sebagai stok saat ini.

Di `let stock = 4;`, `let` memberi izin untuk mengganti nilai melalui nama `stock`. Pada `stock = stock + 1;`, pengenal di kiri adalah tujuan penugasan. Di kanan, `stock` dipakai untuk membaca nilai lama. `+` menjumlahkan dua angka. Potongan `stock + 1` disebut *ekspresi* karena menghasilkan suatu nilai. Baris penugasan tersebut memakai hasil ekspresi untuk mengubah keadaan program.

Sebelum menjalankan, prediksi apa yang dicetak dan berapa nilai terakhirnya di dalam program. Terminal hanya menampilkan `4`. Nilai terakhirnya sudah menjadi `5`, tetapi belum ada instruksi untuk menampilkannya. Tambahkan dua baris ini setelah penugasan dan jalankan ulang.

~~~js
console.log(productName);
console.log(stock);
~~~

## 3. Telusuri urutan dan uji satu perubahan

**Tujuan kecil** · Bedakan nilai yang dihitung dari nilai yang terlihat di terminal.

| Instruksi | Stok sebelum baris | Stok setelah baris | Keluaran yang ditambahkan |
| --- | --- | --- | --- |
| `const productName = "Buku";` | Nama stok belum dipakai | Nama stok belum dipakai |  |
| `let stock = 4;` | Nama stok belum dipakai | 4 |  |
| `console.log(stock);` | 4 | 4 | `4` |
| `stock = stock + 1;` | 4 | 5 |  |
| `console.log(productName);` | 5 | 5 | `Buku` |
| `console.log(stock);` | 5 | 5 | `5` |

Bandingkan jejakmu dengan [contoh acuan](01-contoh-stok.js).

~~~sh
node 03-javascript-dasar/03-variabel/01-contoh-stok.js
~~~

Keluaran acuan adalah `4`, `Buku`, lalu `5`, masing-masing satu baris. Pada berkasmu sendiri, ubah stok awal menjadi `0`. Tulis tiga baris prediksi, jalankan, dan telusuri nilai yang berubah. Pulihkan angka awal. Pindahkan panggilan cetak pertama setelah penugasan, lalu jelaskan mengapa terminal sekarang membaca nilai yang berbeda pada baris pertama.

Kamu baru saja memakai empat tahap PRIMM. Kamu memprediksi hasil (*Predict*), menjalankan kode (*Run*), menelusuri perubahan (*Investigate*), dan memodifikasi satu bagian (*Modify*). Tahap *Make* ada pada [praktikum dengan kasus baru](PRAKTIKUM.md).

## 4. Diagnosis nama dan penugasan

**Tujuan kecil** · Gunakan jenis error untuk menemukan instruksi yang perlu diperbaiki.

Jalankan `node 03-javascript-dasar/03-variabel/02-debug-stok.js` dan cari baris penugasan yang ditunjuk Node. Node akan melaporkan `TypeError: Assignment to constant variable.`. Nilai awal telah tersedia, tetapi penugasan meminta perubahan yang tidak diizinkan oleh deklarasinya. Pada salinan pribadi, pilih satu perbaikan. Jika stok harus diperbarui beberapa kali, gunakan `let`. Jika program hanya membutuhkan nilai awal dan satu hasil tetap, beri hasil itu nama lain dengan `const`. Jelaskan mengapa pilihanmu cocok sebelum menjalankan salinan.

| Gejala | Hal pertama yang diperiksa |
| --- | --- |
| `ReferenceError: Stock is not defined` | Bandingkan ejaan nama saat mendeklarasikan dan membaca. `Stock` dan `stock` berbeda. |
| `ReferenceError: Cannot access 'stock' before initialization` | Cari pembacaan `stock` yang terjadi sebelum deklarasinya dijalankan. |
| `TypeError: Assignment to constant variable.` | Temukan penugasan setelah deklarasi `const`. Periksa apakah aturan program memang membutuhkan perubahan pada nama itu. |
| Terminal mengulang keluaran lama | Cocokkan nama tab dengan nama pada perintah dan pastikan berkas disimpan. |

## Kapan memilih nilai tetap atau nilai yang diperbarui?

Persediaan yang berubah setelah beberapa transaksi membutuhkan nama yang dapat diperbarui. Ketika satu laporan perlu memperlihatkan jumlah sebelum dan sesudah, dua nama tetap seperti `stokAwal` dan `stokAkhir` dapat menjaga kedua nilai tetap tersedia. Bandingkan informasi yang perlu disimpan sebelum memilih bentuknya. Gunakan nama yang menunjukkan satuan jika konteks mudah tertukar, misalnya `jumlahBuku`.

`const` membatasi penugasan melalui nama. Pada bab objek kamu akan belajar bahwa aturan ini berbeda dari perubahan isi objek. Pilihan `const` atau `let` menyampaikan maksud program. Aturan seperti “stok tidak boleh negatif” perlu diperiksa terpisah. Untuk tugas kecil ini, keputusan pertama didasarkan pada keterbacaan dan ketepatan logika. Dampak performa perlu bukti pengukuran pada kasus yang relevan.

## Periksa pemahaman

Tanpa membuka contoh, jawab tiga hal. Apa yang dilakukan JavaScript pada sisi kanan `=`? Mengapa memindahkan `console.log(stock)` mengubah keluaran? Kapan menyimpan nilai lama dan nilai baru sekaligus membantu pembaca?

**Selesai jika** · Kamu dapat menjelaskan jejak, menunjukkan satu diagnosis dan perbaikannya, serta menyelesaikan [praktikum mandiri](PRAKTIKUM.md) pada berkasmu sendiri. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Gambar dua kolom bernama `productName` dan `stock`. Tandai baris yang memperkenalkan nama, mengganti angka, serta menampilkan output. Periksa jejak sebelum menambah instruksi. Jika buntu, gunakan [bantuan bertingkat](../../30-progres-belajar/TUTOR.md).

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
