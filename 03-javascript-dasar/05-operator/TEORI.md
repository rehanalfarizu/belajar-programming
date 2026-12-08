# 03.05 — Hitung dan bandingkan nilai

**Tujuan** · Susun perhitungan dari kebutuhan, jelaskan pengelompokan operasi, dan buktikan keputusan Boolean melalui batas serta variasi.

**Prasyarat** · [03.04 — Konversi tipe](../04-konversi-tipe/TEORI.md). Kamu dapat membedakan number dan string, membaca data melalui nama, serta menjelaskan deklarasi dan assignment. Pastikan data hitungan telah bertipe number.

Satu subbab dapat dikerjakan dalam satu pertemuan. Berhenti dan ulangi bagian yang belum dapat kamu prediksi sebelum merangkai konsep. [Contoh operator](01-contoh-operator.js) menjadi pembanding setelah kamu membuat program. [Diagnosis](02-debug-operator.js) mungkin sudah memuat perbaikan. Reproduksi kesalahan pada berkas tutorial sesuai subbab 11.

## 1. Operator, operand dan nilai hasil

Petugas menghitung dua kelompok buku. Operator menyatakan pekerjaan terhadap nilai, sedangkan nilai yang dikerjakan disebut operand. Pada `4 + 2`, tanda `+` adalah operator dan angka 4 serta 2 adalah operand. Seluruh `4 + 2` merupakan ekspresi, yaitu bagian kode yang menghasilkan nilai. Hasilnya number 6.

Ekspresi dapat dipakai sebagai nilai awal variabel atau sebagai argumen cetak. Ia belum otomatis menjadi output. Jika hasil ingin dilihat pengguna, program perlu memberikannya kepada operasi yang mempunyai efek tampilan. Itulah sebabnya kita memasang `console.log` ketika mengamati hasil.

Bayangkan petugas membaca instruksi “tambahkan dua buku ke empat buku”. Angkanya adalah data, kata tambahkan menyatakan tindakan. Analogi ini membantu memisahkan bagian ekspresi. Bahasa JavaScript menentukan syntax serta aturan tipe yang sebenarnya, sehingga simbol yang sama pada tipe lain dapat memiliki arti berbeda seperti penggabungan string di sesi sebelumnya.

Di Explorer, buka `03-javascript-dasar/05-operator`. Buat berkas kosong `tutorial-operator-saya.js`. Jika sudah ada, gunakan nama lain. Ketik satu baris berikut, simpan dengan **⌘S** dan prediksi hasil.

```js
console.log(4 + 2);
```

Semua percobaan subbab 1–9 memakai berkas tutorial ini. Ketika diminta mengganti isi atau mengubah data, simpan lalu jalankan perintah yang sama dari akar akademi pada terminal VS Code.

```sh
node 03-javascript-dasar/05-operator/tutorial-operator-saya.js
```

Harapannya satu baris 6. Operator `+` pada dua number menghasilkan jumlah. Spasi di sekelilingnya membantu membaca dan tidak mengubah angka. Ganti 4 menjadi 0, simpan dan ulangi. Jelaskan mengapa menambahkan dua pada nol menghasilkan 2.

## 2. Pengurangan menyatakan selisih menurut urutan operand

Ganti seluruh isi berkas tutorial dengan dua baris berikut.

```js
console.log(4 - 2);
console.log(2 - 4);
```

Tanda `-` di antara dua nilai melakukan pengurangan. Nilai kiri dikurangi nilai kanan. Dua baris output adalah 2 lalu-2. Menukar kedua operand dapat mengubah hasil. Tanda minus di depan angka hasil menyatakan nilai negatif.

Untuk stok, kebutuhan biasanya membatasi agar jumlah dipakai tidak melampaui stok awal. Operator pengurangan sendiri tetap dapat menghasilkan angka negatif. Menulis pengurangan belum berarti aturan stok telah divalidasi. Ketika nanti belajar kondisi, kamu dapat memilih tindakan berdasarkan hasil pemeriksaan batas.

**Modifikasi** · Pakai stok awal 8 dan pemakaian 3. Prediksi sisa, jalankan, lalu ganti pemakaian menjadi 9 pada berkas tutorial. Jelaskan bagian mana yang merupakan aturan matematika dan bagian mana yang harus ditentukan kebutuhan aplikasi. Pulihkan data sah setelah mencatat pengamatan.

## 3. Perkalian mengulangi jumlah yang sama

Ganti seluruh isi dengan program kecil berikut.

```js
const priceRupiah = 2000;
const packageCount = 2;
console.log(priceRupiah * packageCount);
```

Tanda `*` adalah operator perkalian dalam JavaScript. Huruf `x` dapat menjadi bagian nama, sehingga bahasa memakai simbol khusus untuk operasi ini. Kedua nama dibaca sebagai nilai saat ekspresi dihitung. Number 2000 dikalikan number 2 menghasilkan 4000.

Perkalian berguna ketika tiap item mempunyai harga sama. Ia tidak dapat menggantikan aturan harga bertingkat yang berbeda untuk tiap item. Pada latihan ini, harga dan jumlah merupakan bilangan bulat kecil dengan satuan yang jelas. `priceRupiah` menyebut rupiah per paket dan `packageCount` menyebut banyak paket.

Prediksi hasil untuk jumlah 1,3 dan 0 sebelum mencoba satu per satu. Hasilnya 2000,6000 dan 0. Ubah hanya data masuk, sehingga operasi yang sama menunjukkan hubungannya dengan data baru. Jika hasil dicetak sebagai angka tetap, perubahan jumlah tidak akan mengikuti kebutuhan.

## 4. Pembagian menghasilkan nilai yang dapat pecahan

Kosongkan berkas tutorial dan ketik dua baris berikut.

```js
console.log(10 / 2);
console.log(7 / 2);
```

Tanda `/` di antara dua operand melakukan pembagian. Harapannya 5 lalu 3.5. Pembagian number tidak otomatis membulatkan ke jumlah benda utuh. Untuk membagi tujuh buku kepada dua orang, hasil 3.5 menunjukkan nilai pembagian, tetapi buku fisik memerlukan aturan pembagian utuh dan sisa yang akan diperiksa berikutnya.

Coba pembagi 0 pada berkas tutorial. `7 / 0` menghasilkan `Infinity`, nilai number khusus yang tidak menyatakan jumlah buku terbatas. `0 / 0` menghasilkan `NaN` yang sudah kamu kenal. Bahasa dapat memberikan nilai tersebut tanpa menghentikan program. Kebutuhan aplikasi tetap perlu membatasi pembagi dan menilai hasilnya. Untuk kegiatan utama gunakan pembagi positif.

## 5. Sisa pembagian berbeda dari hasil bagi

Ganti seluruh isi berkas tutorial dengan satu percobaan berikut.

```js
console.log(7 % 2);
console.log(8 % 2);
```

Operator `%` menghasilkan sisa pembagian. Untuk bilangan bulat nonnegatif pada latihan ini, tujuh dibagi kelompok dua menyisakan satu. Delapan dapat habis dibagi kelompok dua, sehingga sisanya nol. Hasil yang dicetak adalah 1 lalu 0.

Simbol ini tidak berarti persentase pada JavaScript. Menulis `price % 10` menghitung sisa bagi, bukan potongan sepuluh persen. Jika memerlukan persentase, rumus kebutuhan menggunakan perkalian dan pembagian yang sesuai. Perilaku `%` pada bilangan negatif perlu dipelajari tersendiri sebelum dipakai untuk pola perputaran indeks. Latihan ini membatasi input pada angka nonnegatif dan pembagi positif.

**Investigasi** · Buat tiga data jumlah pengunjung 5,6 dan 7 untuk kelompok bertiga. Prediksi sisanya 2,0 dan 1. Jelaskan mengapa angka terakhir dalam kode merupakan ukuran kelompok, bukan jumlah kelompok yang sudah terbentuk.

## 6. Pengelompokan menentukan rumus bisnis

Petugas menjual dua paket. Setiap paket berisi barang 2000 rupiah serta kemasan 1000 rupiah. Dalam bahasa manusia, hitung harga satu paket dahulu, lalu kalikan banyak paket. Ganti seluruh isi berkas tutorial dengan program berikut.

```js
const itemPrice = 2000;
const wrappingPrice = 1000;
const packageCount = 2;
const pricePerPackage = itemPrice + wrappingPrice;
const total = pricePerPackage * packageCount;
console.log(total);
```

Nilai antara `pricePerPackage` memperlihatkan satuan harga per paket. Baris berikutnya menghitung jumlah seluruh pesanan. Harapannya 6000. Tulis jejak sebelum menjalankan.

| Tahap | Nilai yang dibaca | Hasil |
| --- | --- | --- |
| Harga per paket | 2000 dan 1000 | 3000 |
| Total pesanan | 3000 dan 2 | 6000 |
| Cetak | total | Satu baris 6000 |

Setelah dapat menelusurinya, ganti isi dengan dua bentuk ringkas berikut untuk membandingkan aturan yang berbeda.

```js
console.log((2000 + 1000) * 2);
console.log(2000 + 1000 * 2);
```

Pada baris pertama, kurung mengelompokkan penjumlahan sebagai satu operand perkalian. Hasilnya 6000. Pada baris kedua, perkalian mempunyai prioritas pengelompokan lebih tinggi daripada penjumlahan. Ekspresi itu berarti `2000 + (1000 * 2)`, menghasilkan 4000. Kedua program sah secara syntax, tetapi hanya yang pertama memenuhi aturan kemasan per paket dalam kebutuhan ini.

Prioritas menentukan bagaimana ekspresi dikelompokkan. Pada ekspresi biner ini, nilai operand dibaca dari kiri ke kanan sesuai pohon kelompoknya. Jangan menganggap semua simbol dihitung hanya menurut posisi kiri ke kanan. Kurung yang memperjelas aturan bisnis sering lebih mudah ditinjau daripada mengandalkan hafalan prioritas.

**Transfer kecil** · Untuk biaya map yang dikenakan sekali per pesanan, jelaskan mengapa rumusnya berbeda dari biaya kemasan tiap paket. Gunakan kebutuhan [Mini Project stiker](03-mini-project-harga.md) setelah operator perbandingan dipahami.

## 7. Perbandingan urutan menghasilkan Boolean

Promo memerlukan total minimal 5000 rupiah. Kata minimal berarti nilai tepat 5000 harus diterima. Ganti seluruh isi berkas tutorial dengan percobaan batas berikut.

```js
console.log(4999 >= 5000);
console.log(5000 >= 5000);
console.log(5001 >= 5000);
```

`>=` berarti lebih besar atau sama dengan. Operator membaca kedua number dan menghasilkan Boolean. Hasilnya `false`, `true`, `true`. Simbol `>` saja berarti lebih besar, sehingga nilai yang tepat sama tidak diterima. Ganti `>=` menjadi `>` pada berkas tutorial dan jelaskan baris mana yang berubah.

Pasangan `<` dan `<=` bekerja untuk batas atas. Ganti seluruh isi berkas tutorial dengan tiga pemeriksaan batas atas berikut.

```js
console.log(8700 <= 8700);
console.log(8701 <= 8700);
console.log(8699 < 8700);
```

Hasilnya `true`, `false`, `true`. Kebutuhan anggaran “paling banyak 8700” cocok dengan `<=`. Jika syarat menyebut “kurang dari 8700”, gunakan `<`. Pilihan simbol harus berasal dari arti batas, bukan supaya satu contoh lulus.

Pada tahap ini kedua operand perbandingan adalah number. Jika masukan berasal dari string, lakukan konversi sesuai sesi 03.04. Perbandingan string mempunyai aturan lain yang tidak dipakai untuk total rupiah ini.

## 8. Kesamaan ketat membedakan nilai dan tipe

Kosongkan berkas tutorial, kemudian ketik contoh berikut.

```js
console.log(8 === 8);
console.log("8" === 8);
console.log(8 !== 7);
```

`===` memeriksa kesamaan ketat. Untuk string, number dan Boolean pada latihan ini, nilai perlu mempunyai tipe yang sama serta memenuhi kesamaan nilainya. Dua number 8 cocok, sedangkan string `"8"` dan number 8 berbeda tipe. `!==` memeriksa ketidaksamaan ketat. Hasilnya `true`, `false`, `true`.

Bedakan tiga bentuk yang sudah kamu lihat. `=` memberikan nilai awal atau melakukan assignment sesuai letaknya. `===` menanyakan kesamaan. `!==` menanyakan ketidaksamaan. Mengganti satu dengan yang lain berarti mengubah pekerjaan program. Operator `==` mempunyai aturan konversi lain dan tidak digunakan sebagai jalan pintas pada latihan ini.

Nilai khusus mempunyai batas yang perlu diingat. `NaN === NaN` menghasilkan `false`. Untuk pertanyaan apakah suatu hasil merupakan NaN, tetap gunakan `Number.isNaN` seperti sesi sebelumnya. Object juga mempunyai aturan identitas yang dibahas ketika object dipelajari. Jangan menggeneralisasi contoh angka ini untuk seluruh bentuk data.

**Modifikasi** · Bandingkan Boolean `false` dengan string `"false"` menggunakan `===`. Prediksi sebelum menjalankan, kemudian jelaskan kaitannya dengan tipe pada 03.02.

## 9. AND, OR dan NOT menggabungkan keputusan Boolean

### 9.1 AND membutuhkan kedua syarat

Sebuah promo membutuhkan dua keputusan. Total harus memenuhi batas dan pembeli harus anggota. Kedua keputusan itu dapat diuji sendiri dahulu. Ganti isi berkas tutorial dengan program berikut.

```js
const total = (2000 + 1000) * 2;
const enoughTotal = total >= 5000;
const isMember = false;
console.log(total);
console.log(enoughTotal);
console.log(isMember);
```

Prediksi tiga output, yaitu 6000, `true`, `false`. Setelah masing-masing keputusan dapat dijelaskan, tambahkan satu baris berikut.

```js
console.log(enoughTotal && isMember);
```

`&&`, dibaca AND atau “dan”, menghasilkan `true` pada dua operand Boolean hanya jika keduanya `true`. Pada program ini hasil tambahannya `false` karena status anggota belum memenuhi syarat. Ganti hanya `isMember` menjadi `true`, jalankan dan jelaskan perubahan.

### 9.2 OR menerima sedikitnya satu syarat

Untuk kebijakan “anggota atau mempunyai kupon”, salah satu syarat cukup. Kosongkan berkas tutorial sebelum mencoba contoh berikut.

```js
console.log(false || true);
console.log(false || false);
```

`||`, dibaca OR atau “atau”, menghasilkan `true` pada operand Boolean ketika sedikitnya satu `true`. Harapannya `true` lalu `false`. “Atau” di sini tetap benar ketika kedua syarat benar. Kebijakan yang mengharuskan tepat satu syarat merupakan kebutuhan lain.

### 9.3 NOT membalik satu keputusan

Operator `!`, dibaca NOT, membalik Boolean. Coba pada berkas tutorial yang dikosongkan.

```js
console.log(!true);
console.log(!false);
```

Hasilnya `false` lalu `true`. Operator ini hanya mempunyai satu operand, yaitu nilai di kanannya. Untuk gabungan, `!` mempunyai prioritas lebih tinggi daripada `&&`, dan `&&` lebih tinggi daripada `||`. Pakai nama keputusan serta kurung untuk memperjelas maksud. Pada tahap ini kita sengaja memakai operand Boolean. Nilai non-Boolean mempunyai aturan konversi dan pengembalian nilai yang akan diperdalam saat kondisi dipakai.

Isi tabel empat pasangan dua Boolean sebelum membuka pembanding hasil percobaanmu. Buat kolom kiri, kanan, hasil AND dan hasil OR. Ketik tiap pasangan di salinan, jalankan, lalu jelaskan perbedaan kebijakan yang dimodelkan.

## 10. Short-circuit menghentikan pembacaan ketika hasil sudah ditentukan

AND tidak memerlukan nilai kanan ketika nilai kiri sudah `false`. OR tidak memerlukan nilai kanan ketika nilai kiri sudah `true`. Perilaku berhenti lebih awal ini disebut *short-circuit*. Untuk melihat apakah bagian kanan dibaca, buat `diagnosis-short-circuit-saya.js` di folder sesi. Jika sudah ada, pilih nama baru dan sesuaikan perintah. Nama `unknownGate` pada contoh ini sengaja belum dideklarasikan. Ketik dua baris berikut.

```js
console.log(false && unknownGate);
console.log(true || unknownGate);
```

Prediksi hasil, simpan dengan **⌘S**, lalu jalankan dari akar dengan perintah berikut. Perintah yang sama dipakai setelah setiap perubahan diagnosis ini.

```sh
node 03-javascript-dasar/05-operator/diagnosis-short-circuit-saya.js
```

Prediksi apakah muncul `ReferenceError`. Pada dua baris ini, sisi kanan tidak dievaluasi. Hasilnya `false` lalu `true`. Sekarang ganti seluruh isi `diagnosis-short-circuit-saya.js` dengan satu baris berikut.

```js
console.log(true && unknownGate);
```

Kali ini hasil AND belum dapat ditentukan oleh nilai kiri saja. JavaScript mencoba membaca `unknownGate`, sehingga `ReferenceError` terjadi. Ganti kiri menjadi `false` dan buktikan gejala hilang karena pembacaan dilewati. Dalam aplikasi nyata, tetap deklarasikan nama yang memang dibutuhkan. Contoh sengaja salah ini hanya alat mengamati alur evaluasi.

Short-circuit dapat mencegah pekerjaan yang tidak diperlukan, tetapi juga membuat operasi di kanan tidak selalu terjadi. Jangan menaruh pekerjaan yang wajib dilakukan hanya di sisi kanan lalu menganggapnya pasti dijalankan. Cara menulis keputusan dengan blok instruksi akan dipelajari pada sesi kondisi.

## 11. Rangkai pembanding dan diagnosis satu perubahan

Sesudah tahap di atas dipahami, cocokkan hasil dengan [contoh yang disediakan](01-contoh-operator.js).

```sh
node 03-javascript-dasar/05-operator/01-contoh-operator.js
```

Contoh menghasilkan 6000 dan `false`. Ia menghitung total, menyimpan keputusan batas, menyimpan status anggota, kemudian mencetak gabungan keputusan. Tunjukkan nilai antara yang tidak dicetak.

Berkas diagnosis dapat sudah berisi perbaikan. Untuk mereproduksi kesalahan prioritas, buat `diagnosis-operator-saya.js` di folder sesi, dengan nama baru jika diperlukan. Ketik program salah terhadap kebutuhan dua paket berikut.

```js
const total = 3000 + 500 * 2;
console.log(total);
```

Simpan dan jalankan dari akar.

```sh
node 03-javascript-dasar/05-operator/diagnosis-operator-saya.js
```

Prediksi hasil 4000. Kebutuhan menyebut barang 3000 dan kemasan 500 untuk setiap paket, sehingga dua paket seharusnya 7000. Jelaskan kelompok yang salah, perbaiki hanya letak kurung, lalu jalankan lagi. Pada `diagnosis-operator-saya.js` yang telah diperbaiki, ganti operand jumlah `2` menjadi `1`, lalu pulihkan `2`. Prediksi hasil 3500 dan 7000 sebelum menjalankan tiap variasi. Tes tepat batas promo juga perlu membandingkan `>=` dan `>`.

Jika hasil menjadi teks panjang, periksa tipe sebelum menyalahkan prioritas. Jika syarat selalu salah, cetak tiap Boolean secara terpisah. Jika nama tidak tersedia, baca ejaan serta urutan deklarasi. Pilih diagnosis berdasarkan gejala yang dapat dibuktikan.

## 12. Praktikum mandiri dan bukti penggunaan konsep

Toko menjual dua paket berisi barang 3000 dan kemasan 500 rupiah per paket. Promo membutuhkan total minimal 7000 serta status anggota `true`. Buat `mandiri-saya.js` dari berkas kosong pada folder sesi jika belum ada. Pertahankan pekerjaan lama dan tinjau isinya dahulu. Cetak total pada baris pertama serta keputusan promo pada baris kedua. Data contoh menghasilkan 7000 dan `true`.

Tulis data, rumus dan arti batas dalam bahasa manusia sebelum mengetik. Gunakan nama untuk masukan dan hasil keputusan, lalu jelaskan dari source tempat perhitungan dilakukan. Kamu dapat memilih nilai antara untuk memudahkan penelusuran. Simpan dan jalankan.

```sh
node 03-javascript-dasar/05-operator/mandiri-saya.js
node 03-javascript-dasar/uji-latihan.mjs 03.05
```

Pemeriksa mencocokkan stdout untuk dataset contoh. Buat salinan pekerjaan mandiri bernama `variasi-operator-saya.js` di folder sesi. Pertahankan harga barang 3000, kemasan 500 per paket serta batas promo 7000 dari kontrak tugas. Jalankan salinan dengan `node 03-javascript-dasar/05-operator/variasi-operator-saya.js`. Uji tabel berikut dengan mengubah hanya masukan jumlah paket dan status anggota pada salinan itu. Jangan mengganti literal jawaban yang dicetak. Isi prediksi dan jejak sebelum menjalankan.

| Jumlah paket | Anggota | Total | Promo |
| --- | --- | --- | --- |
| 2 | true | 7000 | true |
| 2 | false | 7000 | false |
| 1 | true | 3500 | false |
| 0 | true | 0 | false |
| 3 | true | 10500 | true |

Untuk latihan dengan kebutuhan berbeda, petugas membagi pengunjung menjadi kelompok bertiga. Tentukan jumlah pengunjung sendiri, tampilkan sisa setelah pengelompokan, lalu Boolean apakah tidak ada sisa. Tulis kasus jumlah habis dibagi, ada sisa, dan nol pengunjung. Buat dari kosong pada file baru. Jelaskan mengapa perbandingan ketat dipakai pada hasil sisa, serta keputusan manusia yang belum otomatis ditangani oleh program ini.

Setelahnya, kerjakan [Mini Project anggaran stiker](03-mini-project-harga.md). Di sana biaya map dikenakan sekali, sehingga rumusnya perlu mengikuti kebutuhan yang berbeda dari kemasan per paket.

**Selesai jika** kamu dapat membaca operand serta operator, menyatakan satuan hitungan, menelusuri kelompok operasi, menguji tepat batas, menjelaskan tabel logika dan menunjukkan variasi karya mandiri yang mengikuti masukan. Kelulusan stdout saja masih memerlukan bukti proses menghitung dan mengambil keputusan.

**Remedial** · Ulangi satu operator dengan dua literal bila ekspresi gabungan membingungkan. Gunakan nilai antara saat menelusuri rumus, dan cetak tiap keputusan sebelum menggabungkannya. Catat prediksi, diagnosis, hasil serta tingkat bantuan di [jurnal](../../30-progres-belajar/JURNAL.md). [Tutor](../../30-progres-belajar/TUTOR.md) memberi petunjuk konsep sebelum kode.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Hitung total dua paket berisi barang `3000` rupiah dan kemasan `500` rupiah per paket. Pelanggan memperoleh penanda promo hanya jika total minimal `7000` dan pelanggan adalah anggota. Input anggota adalah `true`. Cetak total dan penanda promo, satu per baris. Jalankan `node 03-javascript-dasar/05-operator/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/05-operator/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [Mini Project harga](03-mini-project-harga.md).

**Rujukan** · [R11](../../.internal/research/REFERENSI.md#r11), [R12](../../.internal/research/REFERENSI.md#r12). [MDN · Expressions and operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators), [ECMAScript · Expressions](https://tc39.es/ecma262/#sec-ecmascript-language-expressions).
