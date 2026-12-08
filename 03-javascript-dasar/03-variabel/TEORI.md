# 03.03 — Simpan nilai dengan let dan const

**Tujuan** · Beri nama pada data, jelaskan kapan nilai dibaca serta diganti, dan pilih deklarasi berdasarkan perubahan yang dibutuhkan.

**Prasyarat** · [03.02 — Teks dan angka](../02-nilai-dan-tipe/TEORI.md). Kamu sudah bisa membuat berkas `.js`, menampilkan string dan number dengan `console.log`, serta membedakan kode dari keluaran terminal.

Kerjakan subbab secara berurutan. Satu subbab boleh menjadi satu pertemuan. Buka teori di preview Markdown dan ketik percobaanmu pada tab editor di sebelahnya. [Contoh stok](01-contoh-stok.js) menjadi pembanding setelah kamu membuat program. [Diagnosis](02-debug-stok.js) memuat kesalahan yang akan dijelaskan. [Praktikum](PRAKTIKUM.md) memakai kasus berbeda.

## 1. Mengapa nilai membutuhkan nama?

Petugas gudang menghitung buku. Angka 4 berarti stok sebelum satu buku datang. Angka 5 berarti stok setelahnya. Jika hanya menulis dua angka pada dua baris, hasilnya dapat dibaca, tetapi hubungan kedua angka belum dinyatakan. Saat stok awal berubah menjadi 10, program juga perlu menghasilkan sisa yang mengikuti angka baru itu.

Variabel memungkinkan program merujuk suatu nilai dengan nama. Hubungan antara nama dan nilai disebut pengikatan atau *binding*. Nama `stock` membantu pembaca memahami bahwa nilai sedang menyatakan stok. Nama `productName` memberi konteks terhadap teks yang menjadi nama produk. Pemilihan nama berpengaruh pada kemampuan orang menelusuri program meskipun komputer dapat menjalankan nama yang singkat.

Bayangkan lembar stok yang memiliki kolom bernama “stok saat ini”. Kolom itu dibaca ketika petugas membuat laporan dan diperbarui setelah barang datang. Dalam kode, deklarasi menetapkan nama serta aturan pemakaiannya. Analogi lembar membantu membayangkan perubahan nilai. JavaScript menentukan cara penyimpanan fisiknya melalui runtime, sehingga gambar kolom ini menjelaskan hubungan logis yang dapat kamu amati.

Sesi ini memakai string dan number. Kita akan menelusuri pengikatan, nilai, dan output dengan tiga pertanyaan. Nama mana yang tersedia pada tahap ini? Nilai apa yang sedang terikat padanya? Instruksi mana yang menampilkan nilai itu?

## 2. Deklarasi dan inisialisasi dengan const

**Tujuan kecil** · Pisahkan nama yang diperkenalkan dari nilai awalnya.

Di Explorer, buka folder `03-javascript-dasar/03-variabel`. Buat berkas kosong `tutorial-variabel-saya.js`. Jika nama itu sudah digunakan, buat nama baru dan gunakan nama tersebut pada perintah berikutnya. Ketik dua baris berikut, lalu simpan dengan **⌘S**.

```js
const productName = "Buku";
console.log(productName);
```

`const` adalah keyword, yaitu kata yang mempunyai peran khusus dalam bahasa. Pada baris pertama, ia memperkenalkan nama `productName` dan mengharuskan nilai awal diberikan. Kegiatan memperkenalkan nama disebut deklarasi. Memberi nilai awal disebut inisialisasi. Keduanya berlangsung melalui satu deklarasi dalam contoh ini.

Tanda `=` menghubungkan nama di kiri dengan nilai awal di kanan. `"Buku"` adalah literal string. Literal ditulis langsung di kode. `productName` adalah identifier atau pengenal yang kita pilih. Pada baris kedua, pemanggilan `console.log` membaca nilai yang terikat pada identifier itu. Teks yang ditampilkan adalah `Buku`.

```text
const productName = "Buku";
      nama          nilai awal

console.log(productName);
            nama dibaca sebagai nilai saat ini
```

`;` menandai akhir statement atau instruksi. Dalam banyak situasi JavaScript dapat menyisipkan titik koma menurut aturannya. Pada latihan ini, tulis `;` secara konsisten agar batas instruksi terlihat. Spasi di sekitar `=` mempermudah membaca dan berbeda fungsinya dari spasi di dalam string, yang merupakan bagian data.

Prediksi apakah terminal menampilkan kata `productName` atau teks `Buku` dan tuliskan alasanmu. Dari akar akademi di terminal VS Code, jalankan perintah berikut.

```sh
node 03-javascript-dasar/03-variabel/tutorial-variabel-saya.js
```

Hasilnya satu baris `Buku`. Ubah hanya literal menjadi `"Spidol"`, simpan, lalu jalankan ulang. Nama yang dibaca tetap sama, sementara nilai yang diberikan pada awal eksekusi berubah. Kembalikan ke `"Buku"` sesudah mencatat hasil.

Sekarang ganti baris cetak menjadi `console.log("productName");`. Prediksi hasil sebelum menjalankan. Kutip meminta teks literal `productName`, sedangkan bentuk tanpa kutip membaca identifier. Setelah mencoba, pulihkan baris cetak awal.

## 3. Nama yang sah dan nama yang membantu pembaca

**Tujuan kecil** · Pilih pengenal yang memenuhi tata bahasa dan menyampaikan maksud.

Untuk latihan ini, mulai nama dengan huruf, garis bawah `_`, atau tanda `$`. Setelah karakter pertama, angka juga boleh digunakan. `stock2` dapat dipakai, sedangkan `2stock` gagal dibaca sebagai nama. Spasi memisahkan bagian kode, sehingga `product name` tidak menjadi satu identifier. Tanda hubung pada `product-name` akan dibaca sebagai operator pengurangan ketika dipakai di antara dua identifier.

JavaScript juga mendukung sejumlah karakter Unicode dalam nama. Kita memakai nama sederhana agar mudah diketik, dicari, dan dibandingkan pada tahap awal. Keyword seperti `const`, `let`, dan `return` mempunyai peran tata bahasa, sehingga pilih nama lain untuk data pada latihan ini.

| Nama | Penilaian untuk latihan | Alasan |
| --- | --- | --- |
| `stock` | Sah dan jelas jika satuan diketahui | Menyatakan stok yang sedang dibahas |
| `bookCount` | Sah dan lebih khusus | Menyebut benda yang dihitung |
| `stock2` | Sah | Angka muncul setelah karakter pertama |
| `2stock` | Gagal sebagai nama | Angka mengawali bentuk yang dimaksud sebagai identifier |
| `product name` | Gagal sebagai satu nama | Spasi membentuk dua bagian |
| `product-name` | Gagal sebagai satu nama variabel | Tanda hubung mempunyai peran operasi |
| `stock` dan `Stock` | Dua nama berbeda | Huruf besar dan kecil dibedakan |

Gunakan kebiasaan `camelCase` untuk nama yang terdiri dari beberapa kata. Huruf kata pertama kecil dan awal kata berikutnya besar, seperti `productName` atau `initialStock`. Ini adalah konvensi keterbacaan. Nama `ProductName` juga dapat sah, tetapi pilih gaya yang konsisten agar pembaca tidak harus mengingat variasi kapitalisasi yang kebetulan.

Buat salinan percobaan pendek berikut. Prediksi baris output dan jelaskan apa arti angka itu.

```js
const bookCount = 4;
console.log(bookCount);
```

Ubah nama deklarasi ke `BookCount` tetapi biarkan pembacaannya `bookCount`. Perhatikan `ReferenceError` yang menyebut nama yang tidak tersedia. Perbaiki dengan memakai ejaan yang sama pada kedua tempat. Coba satu nama yang tidak sah pada salinan terpisah dan bandingkan dengan gejala saat kode baru dibaca.

Nama seperti `x` dapat berguna pada konteks yang sudah jelas. Untuk laporan stok, pilih nama yang mengurangi tebakan. Jika menyimpan harga, `priceRupiah` menyertakan satuan. Nama tidak memaksa nilai bertipe tertentu. Program tetap perlu memperoleh data yang memenuhi aturan.

## 4. let menyatakan izin untuk penugasan ulang

**Tujuan kecil** · Amati nilai awal tanpa mengubahnya dahulu.

Kembali ke `tutorial-variabel-saya.js`. Ganti seluruh isi percobaan menjadi tiga baris berikut.

```js
const productName = "Buku";
let stock = 4;
console.log(stock);
```

Deklarasi `let` memperkenalkan nama yang dapat menerima penugasan ulang. Pada `let stock = 4;`, variabel dimulai dengan nilai 4. Prediksi hasil, simpan, dan jalankan perintah yang sama. Terminal menampilkan 4.

Ubah nilai awal menjadi 0 dan jalankan ulang. Angka nol adalah data stok yang sah pada contoh ini. Program menampilkan nol karena nama `stock` memang merujuk nilai itu. Pulihkan angka 4 sebelum melanjutkan.

Membuat deklarasi tidak otomatis mencetak. Saat `console.log(stock);` dihapus pada salinan, program masih mempunyai data, tetapi terminal tidak memperoleh instruksi untuk menampilkannya. Bandingkan isi program dengan apa yang benar-benar dapat diamati.

## 5. Assignment membaca kanan sebelum memperbarui kiri

**Tujuan kecil** · Telusuri satu perubahan tanpa melompat ke hasil akhir.

Petugas menerima satu buku. Dalam bahasa manusia, kita membaca stok lama, menambahkan barang masuk, lalu memakai hasil hitungan sebagai stok saat ini. Tambahkan baris berikut sesudah cetak stok awal.

```js
stock = stock + 1;
```

Bagian `stock + 1` adalah ekspresi yang menghasilkan nilai. Operator `+` menjumlahkan dua number pada kasus ini. `stock` di kanan meminta nilai lama, yaitu 4. Ekspresi menghasilkan 5. Setelah hasil tersedia, `=` mengganti nilai melalui nama `stock` di kiri.

```text
Nama sebelum perubahan     stock terikat pada 4
Ekspresi di kanan          4 + 1 menghasilkan 5
Penugasan ke kiri          stock kini terikat pada 5
```

Persamaan matematika menggunakan tanda sama dengan untuk menyatakan hubungan kesetaraan. Assignment JavaScript menyatakan tindakan dengan arah pembacaan kanan kemudian penulisan kiri. Kamu dapat membuktikannya melalui nilai sebelum dan sesudah instruksi.

Prediksi berapa baris yang akan dicetak oleh berkas yang sekarang. Jalankan. Hasilnya tetap hanya 4 karena cetak terjadi sebelum penugasan dan belum ada cetak sesudahnya. Tambahkan bagian ini di akhir berkas.

```js
console.log(productName);
console.log(stock);
```

Simpan dan jalankan kembali. Sekarang ada tiga baris output.

```text
4
Buku
5
```

Jejaki setiap instruksi sebelum membuka [contoh pembanding](01-contoh-stok.js).

| Instruksi | Nilai stock sebelum | Nilai stock sesudah | Output tambahan |
| --- | --- | --- | --- |
| `const productName = "Buku";` | Belum digunakan | Belum digunakan | Kosong |
| `let stock = 4;` | Belum digunakan | 4 | Kosong |
| `console.log(stock);` | 4 | 4 | `4` |
| `stock = stock + 1;` | 4 | 5 | Kosong |
| `console.log(productName);` | 5 | 5 | `Buku` |
| `console.log(stock);` | 5 | 5 | `5` |

Pindahkan cetak stok pertama ke bawah penugasan dalam salinan. Tulis prediksi urutan baru sebelum mencoba. Jika hanya dua cetak stok yang kini sama-sama membaca setelah perubahan, keduanya melihat 5. Perubahan posisi menentukan kapan nilai diamati.

## 6. Deklarasi berbeda dari penugasan ulang

**Tujuan kecil** · Perbarui pengikatan yang sudah tersedia dengan instruksi yang tepat.

Pada baris awal `let stock = 4;`, keyword dipakai karena kita sedang memperkenalkan nama. Pada `stock = 5;`, kita memakai nama yang sudah diperkenalkan. Menambahkan `let` lagi pada wilayah deklarasi yang sama mencoba membuat deklarasi baru dengan nama yang sudah digunakan.

Di folder sesi, buat `diagnosis-variabel-saya.js` terpisah dari tutorial. Jika sudah ada, pilih nama baru. Simpan setiap percobaan dengan **⌘S** dan jalankan dari akar akademi dengan `node 03-javascript-dasar/03-variabel/diagnosis-variabel-saya.js`. Ketik kode berikut.

```js
let stock = 4;
let stock = 5;
console.log(stock);
```

Prediksi apakah cetak dapat dijalankan. Node menolak dengan `SyntaxError` mengenai identifier yang sudah dideklarasikan. Perbaiki deklarasi kedua menjadi penugasan, lalu jalankan lagi.

```js
let stock = 4;
stock = 5;
console.log(stock);
```

Hasil setelah perbaikan adalah 5. Nilai pengganti kali ini ditulis langsung. Penugasan juga boleh memakai ekspresi seperti yang kamu lakukan pada stok buku masuk. Jika aturan stok awal berubah, versi hitungan dapat mengikuti nilai awal itu, sementara assignment angka tetap selalu memberikan angka yang ditulis.

Pada kasus ini kita bekerja dalam satu wilayah deklarasi pada berkas yang sama. Cara blok dan fungsi menentukan wilayah pemakaian nama akan dipelajari pada [scope dan closure](../../05-javascript-lanjutan/04-scope-dan-closure/TEORI.md).

## 7. let tanpa nilai awal dan pembacaan terlalu dini

**Tujuan kecil** · Bedakan nilai belum diberikan setelah deklarasi dari nama yang belum boleh dibaca.

`let` mengizinkan deklarasi tanpa ekspresi nilai awal. Coba pada berkas diagnosis yang sudah dikosongkan.

```js
let stock;
console.log(stock);
stock = 4;
console.log(stock);
```

Ketika deklarasi itu dijalankan, JavaScript memberi nilai `undefined`. Cetak pertama menampilkannya. Penugasan berikutnya menyediakan 4 dan cetak kedua membaca 4. Hasilnya adalah `undefined` lalu `4`. Bentuk ini berguna jika suatu nilai baru tersedia pada tahap berikutnya. Jika nilai awal sudah diketahui, menuliskannya langsung membantu pembaca.

Sekarang coba program berbeda di berkas diagnosis.

```js
console.log(stock);
let stock = 4;
```

Node menghasilkan `ReferenceError: Cannot access 'stock' before initialization`. Deklarasi `let` memiliki masa ketika namanya belum boleh dibaca sebelum inisialisasi deklarasinya dijalankan. Istilah yang sering dipakai adalah *temporal dead zone*. Untuk contoh ini, urutkan kegiatan memperoleh nilai sebelum kegiatan membacanya. Jangan menyamakan gejala ini dengan output `undefined` dari program sebelumnya.

`const` memerlukan nilai awal dalam deklarasinya. Coba `const stock;` pada berkas diagnosis dan perhatikan `SyntaxError` tentang initializer yang hilang. Pilih bentuk deklarasi berdasarkan informasi yang memang tersedia.

## 8. Pilih perubahan keadaan atau hasil baru yang tetap

**Tujuan kecil** · Jelaskan alasan pemilihan let atau const dari kebutuhan laporan.

Jika petugas selalu ingin mengetahui stok saat ini setelah beberapa transaksi, pembaruan `let stock` memberi satu nama dengan nilai yang mengikuti transaksi. Jika laporan perlu menyimpan keadaan awal dan akhir sekaligus, gunakan dua nama yang menyatakan tahapnya.

```js
const initialStock = 4;
const deliveredBooks = 1;
const finalStock = initialStock + deliveredBooks;
console.log(initialStock);
console.log(finalStock);
```

Ganti seluruh isi berkas diagnosis dengan program di atas, simpan, lalu jalankan. Hasilnya 4 lalu 5. Pada bentuk ini, `initialStock` tetap dapat dibaca lagi setelah nilai akhir dihitung. Ada satu nama tambahan untuk kebutuhan yang berbeda.

Jika kamu membaca number lalu menyimpannya pada nama lain, nilai yang dibaca saat itu menjadi nilai awal nama baru. Ganti seluruh isi berkas diagnosis dengan contoh berikut agar deklarasinya tidak bertabrakan dengan percobaan sebelumnya.

```js
let stock = 4;
const recordedStock = stock;
stock = stock + 1;
console.log(recordedStock);
console.log(stock);
```

Prediksi hasil sebelum menjalankan. Output adalah 4 lalu 5. `recordedStock` merekam nilai number ketika deklarasinya dijalankan. Ia tidak menyimpan rumus yang terus dihitung ulang setiap kali `stock` berubah.

Jalankan [berkas diagnosis](02-debug-stok.js) dari akar akademi.

```sh
node 03-javascript-dasar/03-variabel/02-debug-stok.js
```

`TypeError: Assignment to constant variable.` terjadi karena kode meminta penugasan ulang melalui nama yang dideklarasikan dengan `const`. Pada salinanmu, perbaiki sesuai salah satu kebutuhan di atas. Tunjukkan alasan sebelum memilih keyword.

`const` membatasi penugasan ulang melalui nama. Perubahan isi object mempunyai aturan yang akan dibahas ketika object diperkenalkan. Aturan domain, misalnya stok tidak boleh negatif, memerlukan pemeriksaan tersendiri. Dalam sesi ini, data latihan dipilih agar memenuhi kontrak.

## 9. Debugging berdasarkan jenis gejala

Gunakan berkas diagnosis milikmu untuk mencoba satu gejala per eksekusi. Catat prediksi, pesan Node, baris yang ditunjuk, perbaikan, dan hasil setelah perbaikan. Pertahankan pesan error aslinya saat meminta bantuan.

| Gejala | Makna pada contoh | Langkah pertama |
| --- | --- | --- |
| `SyntaxError` pada nama | Susunan nama atau deklarasi tidak dapat dibaca | Periksa nama yang diawali angka dan deklarasi ganda |
| `ReferenceError: Stock is not defined` | Nama yang dibaca berbeda dari nama tersedia | Cocokkan ejaan serta kapitalisasi |
| `Cannot access 'stock' before initialization` | Nama dibaca terlalu dini | Telusuri posisi pembacaan dan deklarasi |
| `Assignment to constant variable.` | Penugasan ulang dilakukan pada const | Tentukan apakah butuh pembaruan atau nama hasil baru |
| Output lama terus muncul | Berkas atau data yang dijalankan mungkin berbeda | Simpan dengan ⌘S dan cocokkan path pada perintah |

Perbaiki satu bagian dahulu. Bila mengganti semua nama sekaligus, penyebab semula menjadi sulit dilacak. Setelah benar, gunakan satu variasi input agar perbaikan tidak hanya cocok dengan contoh awal.

## 10. Latihan bertingkat dan bukti pemahaman

Tutup pembanding lalu lakukan tiga tugas berikut. Simpan pekerjaan pada berkas milikmu dan jelaskan dengan kata sendiri sebelum meminta petunjuk.

1. **Membaca.** Pada program number yang berisi `const recordedStock = stock;`, prediksi hasil jika penugasan ulang `stock` dipindahkan sebelum deklarasi `recordedStock`. Sebutkan kapan nilai direkam.
2. **Melengkapi.** Buat catatan dua tahap untuk persediaan tiga map yang menerima dua tambahan. Pilih nama, tulis deklarasi awal, lalu lengkapi bagian menghitung nilai baru dan mencetak. Tulis nilai antara sebelum menjalankan.
3. **Membuat.** Kerjakan [rekap kursi lokakarya](PRAKTIKUM.md) dari kebutuhan. Pertahankan nama file yang diminta pemeriksa. Jelaskan bagaimana kodenya menghitung perubahan dari data yang disimpan.

**Selesai jika** kamu bisa membedakan deklarasi, inisialisasi dan assignment, menunjukkan satu diagnosis beserta perbaikan, menjelaskan pilihan nama, dan memperlihatkan karya mandiri yang berubah benar pada data baru.

Tes output memberi bukti mengenai baris yang terlihat pada satu dataset. Untuk membuktikan cara menghitung, tunjukkan instruksi yang membaca data awal, operasi yang dilakukan, serta hasil variasi. Jika hanya menulis semua hasil dengan angka tetap, tes contoh dapat lulus tetapi bukti perhitungannya masih perlu dilengkapi. Gunakan pemeriksaan source dan tabel jejak pada praktikum.

**Remedial** · Kembali ke dua baris pada subbab 2 jika nama dan literal masih tertukar. Gunakan subbab 5 untuk kesulitan urutan baca/tulis dan subbab 7 untuk pembacaan dini. Catat tingkat bantuan serta hasil percobaan di [jurnal](../../30-progres-belajar/JURNAL.md). [Tutor](../../30-progres-belajar/TUTOR.md) dapat memberi petunjuk konsep sebelum potongan kode.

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

**Rujukan** · [R08](../../.internal/research/REFERENSI.md#r08), [R09](../../.internal/research/REFERENSI.md#r09). [Deklarasi let dan const ECMAScript](https://tc39.es/ecma262/#sec-let-and-const-declarations), [MDN · Grammar and types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types), [MDN · let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let), [MDN · const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const).
