# 03.12 — Baca tata bahasa dan makna ekspresi

**Tujuan** · Membaca token dan struktur ekspresi JavaScript, menggambarkan pengelompokannya sebagai pohon sintaks sederhana, lalu membedakan kode yang tidak dapat diparse dari kode yang berjalan tetapi melanggar aturan bisnis.

**Prasyarat** · [03.03 — Variabel](../03-variabel/TEORI.md) untuk `const` dan identifier, [03.05 — Operator](../05-operator/TEORI.md) untuk aritmetika dan prioritas, serta sesi sebelumnya sesuai urutan pada [03.11 — Object](../11-object/TEORI.md). Materi ini juga mengandalkan literal, ekspresi, assignment, dan `console.log` yang telah dipelajari.

**Peran berkas** · [TEORI.md](TEORI.md) adalah bacaan dan tutorial. [Contoh pembanding](01-contoh-prioritas.js) menghitung biaya kemasan per unit. [Contoh diagnosis](02-debug-prioritas.js) memiliki ekspresi valid yang salah untuk aturan tersebut. `tutorial-grammar-saya.js`, `diagnosis-grammar-saya.js`, dan `mandiri-saya.js` adalah berkas kerja terpisah; materi tidak membuat atau mengisi jawaban pelajar. Tes lama [uji.test.mjs](uji.test.mjs) memeriksa `latihan.mjs`, bukan berkas mandiri.

## 1. Mengapa bentuk kode dan maksud program perlu dibedakan?

Toko menerima harga barang, biaya kemasan, dan jumlah unit. Pemilik toko memilih aturan bahwa kemasan dikenakan pada setiap unit. Harga satu unit adalah `1200`, biaya kemasan per unit `300`, dan jumlah `3`; total yang diharapkan adalah `(1200 + 300) × 3`, yaitu `4500`.

Program harus melewati dua pertanyaan berbeda. Pertama, apakah susunan karakter membentuk JavaScript yang dapat dibaca? Inilah pertanyaan tata bahasa atau *grammar*. Kedua, apakah ekspresi yang dibaca itu menyatakan aturan bisnis yang benar? Kode dapat memenuhi grammar, dijalankan tanpa error, tetapi tetap menghitung aturan lain. Dalam kasus ini `1200 + 300 * 3` adalah ekspresi JavaScript yang sah, namun nilainya `2100` karena biaya kemasan dikenakan sekali setelah harga barang dikalikan.

Analogi tata bahasa manusia hanya membantu menjelaskan bahwa susunan memiliki aturan. JavaScript tidak memahami maksud pemilik toko; parser memeriksa bentuk sintaks, sedangkan programmer harus menghubungkan hasil dengan kebutuhan. Karena itu, angka keluaran yang terlihat masuk akal belum membuktikan aturan bisnis sudah benar.

## 2. Kenali token dalam satu deklarasi

Buat berkas kosong `tutorial-grammar-saya.js` di `03-javascript-dasar/12-tata-bahasa`. Ketik kode berikut sebagai seluruh isi.

```js
const unitPrice = 1200;
const packingFee = 300;
const quantity = 3;

console.log(unitPrice);
```

Komputer memproses teks program melalui beberapa tahap. Secara sederhana, karakter seperti `c`, `o`, `n`, `s`, `t` dikenali sebagai kata kunci `const`; rangkaian `unitPrice` dikenali sebagai nama; `1200` sebagai literal number; dan `=` sebagai tanda pemisah initializer dalam deklarasi ini. Unit bermakna yang dikenali dari tulisan itu disebut token. Spasi dan baris baru membantu manusia memisahkan bagian, meskipun beberapa spasi di sekitar operator boleh dihilangkan tanpa mengubah token.

`const` adalah kata kunci untuk mendeklarasikan nama yang tidak akan di-assignment ulang. Identifier adalah nama yang dipilih programmer, seperti `unitPrice`. Literal adalah nilai yang ditulis langsung, seperti `1200`. Dalam deklarasi `const`, tanda `=` memperkenalkan initializer: JavaScript mengevaluasi ekspresi di kanannya lalu mengikat hasilnya ke nama yang dideklarasikan di kirinya. Ini berbeda dari bentuk assignment expression seperti `total = nilai`, yang mengubah binding yang sudah ada dan tidak dibahas pada baris deklarasi ini. Titik koma pada contoh menutup statement secara eksplisit; banyak kode JavaScript dapat berjalan tanpa titik koma akhir karena aturan bahasa, tetapi sesi ini menuliskannya agar batas statement mudah dilihat.

Simpan dengan **⌘S**. Sebelum menjalankan, prediksi satu baris keluaran. Dari akar akademi jalankan:

```sh
node 03-javascript-dasar/12-tata-bahasa/tutorial-grammar-saya.js
```

Keluaran tahap awal adalah `1200`. Tambahkan dua baris `console.log(packingFee);` dan `console.log(quantity);` setelahnya. Prediksi jumlah baris dan jalankan lagi; hasilnya `1200`, `300`, `3`. Tiga deklarasi menyimpan tiga number, tetapi belum menghitung biaya total.

## 3. Bentuk ekspresi dan urutan evaluasinya

Ganti seluruh isi berkas tutorial dengan kode berikut:

```js
const unitPrice = 1200;
const packingFee = 300;
const quantity = 3;
const total = (unitPrice + packingFee) * quantity;

console.log(total);
```

Sebuah ekspresi adalah susunan yang menghasilkan nilai. Dalam deklarasi ini, ekspresi initializer `unitPrice + packingFee` menghasilkan operand kiri untuk perkalian dengan `quantity`. Tanda kurung mengelompokkan penjumlahan sehingga hasilnya `1500`, lalu perkalian menghasilkan `4500`. Baris `const total = ...;` adalah statement deklarasi: ia mengikat nilai hasil ekspresi ke nama `total`. `console.log(total);` adalah statement pemanggilan yang menampilkan nilai itu.

Prediksi hasil sebelum menjalankan perintah tutorial yang sama. Jejak nilainya:

| Tahap | Ekspresi atau operasi | Nilai |
| --- | --- | ---: |
| Baca literal pada deklarasi | `unitPrice`, `packingFee`, `quantity` | 1200, 300, 3 |
| Evaluasi di dalam kurung | `1200 + 300` | 1500 |
| Kalikan dengan jumlah | `1500 * 3` | 4500 |
| Ikat hasil dan cetak | `total` | 4500 |

Operator tidak “mengubah” nilai deklarasi asal. `unitPrice` tetap `1200`, `packingFee` tetap `300`, sedangkan `total` menerima nilai baru hasil ekspresi.

## 4. Gambarkan pohon struktur yang diparse

Parser mengelompokkan token sesuai aturan JavaScript. Salah satu gambaran untuk bagian ekspresi saja adalah *abstract syntax tree* atau AST: pohon struktur yang menunjukkan operasi mana menjadi induk dan bagian mana menjadi anaknya. Pohon sintaks untuk seluruh program juga mencakup deklarasi, nama, dan statement lain; diagram ini sengaja hanya memusatkan perhatian pada ekspresi aritmetika.

Untuk `(unitPrice + packingFee) * quantity`, pohonnya:

```text
             *
           /   \
          +   quantity
        /   \
 unitPrice  packingFee
```

Simpul `*` berada di puncak karena perkalian menerima seluruh hasil `+` sebagai operand kiri. Simpul `+` menggabungkan harga dan biaya. Daun `unitPrice`, `packingFee`, dan `quantity` adalah nama yang nantinya dibaca sebagai nilai. Bentuk pohon membantu menelusuri struktur; pohon ini bukan diagram urutan karakter atau gambar yang otomatis dibuat oleh Node.

Gambarkan dengan cara yang sama untuk `unitPrice * quantity + packingFee`. Jangan hitung dulu: tentukan operator yang menjadi simpul teratas dan tulis operand kiri serta kanannya.

## 5. Prioritas operator dapat mengubah aturan bisnis

Jika tanda kurung pada contoh dihapus, JavaScript memakai aturan prioritas operator yang sudah dipelajari: perkalian dikelompokkan sebelum penjumlahan. Karena itu `unitPrice + packingFee * quantity` dibaca setara dengan `unitPrice + (packingFee * quantity)`, bukan `(unitPrice + packingFee) * quantity`.

```text
      +
    /   \
unitPrice  *
          / \
 packingFee quantity
```

Dengan angka contoh, `300 * 3` menjadi `900`, kemudian `1200 + 900` menjadi `2100`. Hasil itu cocok dengan aturan biaya kemasan sekali per pesanan, tetapi tidak cocok dengan kontrak biaya per unit. Kedua ekspresi valid, dan parser dapat membangun struktur keduanya. Yang perlu diperiksa adalah aturan bisnis dan pohon yang terbentuk.

Kurung bukan dekorasi dan bukan perintah agar semua hal di dalamnya dijalankan sebelum program lain. Kurung menentukan pengelompokan ekspresi; nilai subekspresi dihitung ketika operasi yang memakainya membutuhkan nilai itu. Untuk contoh number tanpa efek samping, menelusuri anak-anak pohon dari bawah ke atas cukup menjelaskan hasil.

## 6. Bedakan SyntaxError dari hasil yang sah tetapi keliru

Tata bahasa menetapkan token dan susunan yang diterima parser. `const total = (unitPrice + ) * quantity;` memiliki operator `+` tanpa ekspresi di sebelah kanannya. Parser tidak dapat membentuk sintaks yang lengkap dan Node melaporkan `SyntaxError`. Program tidak mulai menjalankan statement; karena itu jangan mengharapkan `console.log` sesudah baris tersebut mencetak hasil.

Untuk melihat gejala itu sendiri, buat `syntax-error-grammar-saya.js` dari berkas kosong dan ketik seluruh isi berikut. Baris yang tidak lengkap memang sengaja salah:

```js
const unitPrice = 1200;
const packingFee = 300;
const quantity = 3;
const total = (unitPrice + ) * quantity;

console.log(total);
```

Jalankan pemeriksaan sintaks dari akar akademi:

```sh
node --check 03-javascript-dasar/12-tata-bahasa/syntax-error-grammar-saya.js
```

Perintah ini keluar dengan kode bukan nol dan menampilkan `SyntaxError`; posisi atau teks rinci pesan dapat berbeda menurut versi Node. Tidak ada keluaran `console.log`, sebab file tidak berhasil diparse. Untuk mengonfirmasi perbaikannya, ubah hanya bagian setelah `+` menjadi `packingFee`, simpan, dan jalankan perintah `node --check` yang sama. Pemeriksaan sintaks kini lulus, meskipun untuk melihat hasil program kamu tetap perlu menjalankan perintah `node` tanpa `--check`.

Sebaliknya, `const total = unitPrice + packingFee * quantity;` dapat diparse, lalu dijalankan, tetapi mungkin tidak memenuhi aturan toko. Itu bukan `SyntaxError`. Ia memiliki struktur dan arti operasi yang sah dalam JavaScript; kesalahannya adalah pemilihan struktur tersebut tidak sesuai aturan biaya per unit.

Saat gejala muncul, tentukan kategori masalah sebelum mengedit:

1. Jika parser menolak susunan kode, cari token wajib yang hilang atau tanda baca yang salah.
2. Jika program berjalan tetapi angka salah, tulis kontrak, gambarkan struktur ekspresi, lalu telusuri nilai setiap operasi.
3. Jika hasil sesuai untuk satu contoh, tetap uji variasi seperti jumlah nol dan data lain yang masih memenuhi kontrak.

Perbedaan ini mencegah kita memperbaiki rumus dengan menebak atau menyebut setiap hasil salah sebagai syntax error.

## 7. Bangun aturan kedua tanpa mengacaukan contoh

Biaya kemasan per pesanan dihitung satu kali. Untuk aturan ini, harga barang dikalikan jumlah dahulu, lalu biaya kemasan ditambahkan. Ganti seluruh isi `tutorial-grammar-saya.js` dengan:

```js
const unitPrice = 1200;
const packingFee = 300;
const quantity = 3;
const perOrderTotal = unitPrice * quantity + packingFee;

console.log(perOrderTotal);
```

Prediksi sebelum menjalankan. Prioritas mengelompokkan perkalian terlebih dahulu: `1200 * 3` menghasilkan `3600`, kemudian penjumlahan `+ 300` menghasilkan `3900`. Nama `perOrderTotal` menjelaskan aturan yang dihitung; identifier adalah nama yang programmer pilih, bukan keyword khusus.

Untuk jumlah nol, aturan biaya per pesanan dapat memiliki kebijakan bisnis berbeda: toko dapat tetap menagih kemasan atau membebaskannya. Ekspresi di atas tetap menambahkan `packingFee` meski `quantity` nol. Keputusan itu bukan ditentukan AST; tulis aturan terlebih dahulu, lalu pilih ekspresi yang mengimplementasikannya. Jangan menyimpulkan kebijakan dari tanda kurung saja.

## 8. Prediksi, jalankan, selidiki, modifikasi, dan buat program

Sebelum melihat pembanding, baca ekspresi pada subbab 3 dan jawab dari ingatan:

1. Operator apa yang berada di puncak pohonnya?
2. Apa nilai subekspresi di dalam kurung?
3. Berapa nilai `total` sesudah initializer dievaluasi dan hasilnya diikat?
4. Apakah menghapus kurung menimbulkan syntax error atau mengubah pengelompokan?

Catat prediksi dan alasan, jalankan `tutorial-grammar-saya.js`, lalu bandingkan keluaran dengan `4500`. Buat `jejak-grammar-saya.js` sebagai salinan, bukan dengan mengubah contoh pembanding. Ubah hanya ekspresi menjadi `unitPrice + packingFee * quantity`. Gambarkan pohon, prediksi `2100`, simpan, dan jalankan:

```sh
node 03-javascript-dasar/12-tata-bahasa/jejak-grammar-saya.js
```

Bandingkan angka tersebut dengan aturan biaya per unit. Selanjutnya ubah satu bagian agar biaya dikenakan satu kali per pesanan dan jelaskan pohon baru beserta hasilnya `3900`. Setelah itu buat program baru untuk kasus latihan mandiri; jangan hanya mengganti angka pada ekspresi tutorial.

## 9. Debugging: kode berjalan, tetapi pengelompokan salah

Buat `diagnosis-grammar-saya.js` baru agar [contoh diagnosis](02-debug-prioritas.js) tetap utuh. Ketik kode berikut sebagai seluruh isi:

```js
const unitPrice = 1200;
const packingFee = 300;
const quantity = 3;

console.log(unitPrice + packingFee * quantity);
```

Prediksi hasil dan gambarkan pohon sebelum menjalankan. Dari akar akademi jalankan:

```sh
node 03-javascript-dasar/12-tata-bahasa/diagnosis-grammar-saya.js
```

Keluaran awal adalah `2100`, bukan `4500`. Tidak ada SyntaxError karena ekspresinya valid. Periksa operator di puncak pohon: `+`. Untuk aturan biaya per unit, pindahkan tanda kurung agar penjumlahan menjadi anak yang dievaluasi sebagai operand kiri `*`. Ubah hanya ekspresinya menjadi `(unitPrice + packingFee) * quantity`, simpan dan jalankan lagi. Hasilnya `4500`.

Uji kasus jumlah nol pada salinanmu. Untuk biaya per unit, hasilnya nol. Untuk biaya per pesanan pada contoh, hasilnya `300`. Jelaskan perbedaan itu sebagai konsekuensi aturan bisnis, bukan sebagai kesalahan parser.

## 10. Praktik terbimbing: bandingkan dua aturan katering

Buat `praktik-grammar-saya.js` dari berkas kosong di folder sesi. Katering menjual makanan seharga `800` per porsi. Biaya pengantaran adalah `500`. Bandingkan kebijakan bahwa pengantaran dikenakan per porsi dengan kebijakan bahwa pengantaran dikenakan satu kali per pesanan.

Ketik ini sebagai seluruh isi berkas:

```js
const mealPrice = 800;
const deliveryFee = 500;
const mealCount = 2;
const perMealTotal = (mealPrice + deliveryFee) * mealCount;

console.log(perMealTotal);
```

Prediksi dan jalankan dari akar akademi:

```sh
node 03-javascript-dasar/12-tata-bahasa/praktik-grammar-saya.js
```

Keluaran pertama adalah `2600`: `800 + 500` dihitung dahulu, lalu dikali dua. Tambahkan baris berikut dan prediksi perbedaan hasilnya:

```js
const perOrderTotal = mealPrice * mealCount + deliveryFee;
console.log(perOrderTotal);
```

Jalankan kembali. Hasil kedua `2100`, sebab biaya pengantaran hanya ditambahkan satu kali. Ganti `mealCount` menjadi `0`, prediksi kedua kebijakan, simpan dan jalankan lagi. Bandingkan `0` dan `500`, lalu tuliskan kebijakan bisnis yang akan dipilih dan alasannya. Praktik ini memakai kasus katering, berbeda dari tugas mandiri biaya barang dan kemasan.

## 11. Latihan mandiri: tulis estimasi biaya per unit

Toko kerajinan mengenakan biaya kemasan untuk setiap barang. Buat `mandiri-saya.js` dari berkas kosong di folder sesi. Tulis fungsi `estimateTotal(unitPrice, quantity, packingFee)` yang mengembalikan total harga dan kemasan per unit. Gunakan hanya satu ekspresi hasil yang jelas; jangan mengubah input.

Kontrak: setiap input adalah bilangan bulat nonnegatif paling besar `1000000`. Nilai ini menjaga hasil contoh tetap jauh di bawah batas aman integer. Validasi tipe, data negatif, dan nilai di luar kontrak bukan sasaran sesi.

Program harus menampilkan tepat tiga baris dengan urutan:

1. `estimateTotal(1200, 3, 300)` menghasilkan `4500`.
2. `estimateTotal(1200, 0, 300)` menghasilkan `0`.
3. Variasi kebijakan per pesanan untuk data positif yang sama menghasilkan `3900`.

**Kriteria penerimaan**

- `mandiri-saya.js` memuat fungsi bernama `estimateTotal` yang mengembalikan number.
- Biaya kemasan per unit dikelompokkan bersama harga sebelum dikalikan jumlah.
- Jumlah nol menghasilkan `0`.
- Variasi biaya per pesanan ditulis terpisah dan menghasilkan `3900`; ia tidak diam-diam mengganti fungsi utama.
- Output tepat tiga baris sesuai urutan; kamu bisa menggambarkan pohon kedua aturan dan menjelaskan hasilnya.

Sebelum menjalankan, tulis prediksi dan alasan. Simpan, lalu dari akar akademi jalankan:

```sh
node 03-javascript-dasar/12-tata-bahasa/mandiri-saya.js
```

## 12. Evaluasi, tes, dan langkah berikutnya

Dari akar akademi, uji keluaran pada berkas yang kamu buat:

```sh
node 03-javascript-dasar/uji-latihan.mjs 03.12
```

Pemeriksa menjalankan `mandiri-saya.js` dan membandingkan `stdout` dengan tiga hasil contoh. Tes ini membuktikan kontrak keluaran pada dataset tersebut, bukan bahwa struktur ekspresi selalu mengikuti aturan per unit. Untuk bukti logika, tinjau source, gambarkan pohon, dan jalankan variasi input yang tetap memenuhi kontrak. Jangan menambah output debug pada berkas mandiri karena akan mengubah kontrak tiga baris.

Tes lama `node --test 03-javascript-dasar/12-tata-bahasa/uji.test.mjs` memeriksa fungsi pada `latihan.mjs`, bukan `mandiri-saya.js`. Starter lama masih berisi TODO; selama TODO belum dikerjakan, kegagalan berarti starter belum selesai dan tidak menilai karya mandiri sesi ini. Jangan menyalin jawaban ke starter lama atau menyebut tes tersebut sebagai bukti tugas baru.

**Selesai jika** · Kamu dapat menunjukkan token pada deklarasi, menjelaskan beda grammar dan aturan bisnis, menggambar pengelompokan ekspresi, memprediksi hasil dengan dan tanpa kurung, serta membuat variasi yang menangani jumlah nol sesuai kebijakan. Catat prediksi, output, pohon, diagnosis, dan bantuan yang dipakai dalam [jurnal](../../30-progres-belajar/JURNAL.md). Jurnal adalah bukti proses, bukan penilaian kemampuan otomatis.

**Remedial** · Jika output salah, salin ekspresi saja, lingkari operator, gambar simpul paling atas, lalu telusuri nilai anaknya. Jika parser menolak kode, cari token atau operand yang hilang sebelum menilai aturan bisnis.

**Langkah berikutnya** · [03.13 — Pilih aksi dari beberapa kode tetap](../13-pilihan-switch/TEORI.md).

**Rujukan** · [R09](../../.internal/research/REFERENSI.md#r09) untuk grammar dan semantik normatif ECMAScript; [R44](../../.internal/research/REFERENSI.md#r44) untuk lexical grammar dan token; [R12](../../.internal/research/REFERENSI.md#r12) untuk ekspresi serta prioritas operator; [R102](../../.internal/research/REFERENSI.md#r102) untuk bentuk node AST pada spesifikasi komunitas ESTree. Diagram di sesi ini disederhanakan untuk mengajarkan pengelompokan; diagram bukan keluaran parser Node dan bukan format AST baku JavaScript.
