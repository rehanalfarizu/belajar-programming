# 03.02 — Kenali teks, angka, dan kondisi

**Tujuan** · Pilih bentuk nilai yang sesuai untuk informasi sederhana dan buktikan jenisnya melalui percobaan kecil.

**Prasyarat** · [03.01 — Dua instruksi tampilan](../01-halo-dunia/TEORI.md). Kamu sudah bisa membuat berkas `.js`, mengetik `console.log(...)`, menyimpan dengan **⌘S**, dan menjalankannya dari terminal.

Sesi ini mempunyai beberapa tahap yang bisa dipelajari pada waktu berbeda. Mulai dari teks, lalu angka dan pemeriksaan jenis. Setelah bisa menjelaskan ketiganya, lanjutkan Boolean dan dua cara menyatakan ketiadaan. Gunakan [contoh acuan](01-contoh-nilai.js) setelah mencoba tahapnya. [Berkas diagnosis](02-debug-nilai.js) membandingkan teks dan Boolean.

## 1. Nilai membawa informasi yang mempunyai arti

Sebuah loket mencatat nama kegiatan, jumlah kursi, dan apakah pendaftaran dibuka. Ketiganya merupakan data, tetapi kegiatan yang dapat dilakukan terhadap data itu berbeda. Nama dipakai sebagai label. Jumlah kursi dapat ditambah ketika kursi baru tersedia. Status dibuka mempunyai dua keputusan yang sudah ditentukan, benar atau salah.

*Tipe data* menyebut jenis nilai yang sedang digunakan. Pada awal ini kita mengenali tipe melalui cara menulisnya, hasil operator, dan perilakunya. Bentuk yang terlihat pada terminal hanya salah satu bukti. String `"7"` dan number `7` bisa sama-sama tampil sebagai `7`, sementara kode memperlakukan keduanya berbeda.

Bayangkan lembar formulir dengan kolom nama, jumlah, dan status. Judul kolom membantu orang memilih data yang sesuai. JavaScript menentukan tipe dari nilai yang ada pada saat program berjalan. Tulisan label di formulir atau nama berkas belum menjamin bahwa nilai di dalam program sudah sesuai. Kita akan membuktikannya satu langkah demi satu langkah.

## 2. String menyimpan teks

**Tujuan kecil** · Bedakan batas string pada kode dari karakter yang ditampilkan.

Di Explorer, buat berkas kosong `tutorial-nilai-saya.js` dalam `03-javascript-dasar/02-nilai-dan-tipe`. Jika nama itu sudah dipakai, buat nama baru dan sesuaikan perintah. Ketik satu baris ini.

```js
console.log("Bengkel Buku");
```

Tanda kutip ganda mengawali dan mengakhiri literal string. Literal adalah nilai yang ditulis langsung dalam kode. Huruf dan spasi di dalam kutip membentuk isi string. Nama `console` dan `log` tetap mempunyai peran yang kamu gunakan di pelajaran sebelumnya. Kali ini yang diselidiki adalah nilai di dalam tanda kurung.

Prediksi apakah terminal menampilkan kutip. Simpan dengan **⌘S** dan jalankan dari akar akademi.

```sh
node 03-javascript-dasar/02-nilai-dan-tipe/tutorial-nilai-saya.js
```

Keluaran satu barisnya adalah `Bengkel Buku`. Kutip membantu pengurai susunan kode, yang disebut parser, mengenali teks, sedangkan yang dicetak adalah isinya. Ubah teks ke `"Bengkel  Buku"` dengan dua spasi di antara kata dan ulangi. Jelaskan karakter yang berubah. Spasi dalam string menjadi bagian data.

String boleh memakai kutip tunggal selama pasangan pembuka dan penutupnya cocok. Ganti seluruh isi berkas dengan contoh berikut.

```js
console.log('Buku "Merah"');
```

Prediksi hasil sebelum mencoba. Kutip tunggal membatasi string, sehingga kutip ganda di bagian dalam menjadi isi teks. Hasilnya `Buku "Merah"`. Pada salinan, hilangkan kutip penutup dan amati `SyntaxError`. Perbaiki satu karakter itu dan jalankan ulang.

Teks yang berisi angka tetap string. Untuk kode rak seperti `"007"`, nol di depan membantu mengidentifikasi rak. Kita ingin mempertahankannya sebagai bagian nama. Tambahkan percobaan berikut setelah contoh kutip dan jelaskan mengapa output harus tetap memuat tiga karakter angka.

```js
console.log("007");
```

## 3. Number menyimpan nilai angka untuk perhitungan

**Tujuan kecil** · Baca satu literal number dan bentuk keluarannya.

Ganti isi berkas percobaan dengan satu baris berikut.

```js
console.log(7);
```

Angka tanpa kutip ini adalah number. Simpan, prediksi, lalu jalankan perintah yang sama. Keluaran `7` tampak seperti string `"7"` bila keduanya hanya dicetak. Tipe dapat membuat operasi berikutnya berbeda, sehingga kita perlu alat pengamatan lain pada subbab selanjutnya.

Number dapat menyatakan pecahan dan nilai negatif. Coba satu per satu dengan mengganti argumen cetak.

```js
console.log(2.5);
console.log(-2);
```

Titik pada `2.5` merupakan pemisah desimal dalam kode JavaScript. Tanda minus pada `-2` menyatakan nilai negatif. Harapannya dua baris `2.5` dan `-2`. Jika menulis `2,5` di antara kurung, koma mempunyai peran memisahkan argumen, sehingga hasilnya berbeda dari satu literal pecahan. Gunakan titik untuk percobaan number ini.

Harga dan jumlah perlu aturan lebih khusus pada aplikasi nyata. Jumlah kursi lazimnya bulat dan nonnegatif. Tipe number sendiri juga dapat mewakili nilai negatif serta pecahan, jadi mengenali tipe adalah salah satu langkah sebelum memeriksa aturan data.

## 4. typeof membantu mengamati jenis nilai

**Tujuan kecil** · Jelaskan mengapa nilai dan hasil pemeriksaan jenis dapat terlihat berbeda.

`typeof` adalah operator bawaan JavaScript untuk menghasilkan nama jenis suatu nilai. Ia ditulis sebelum nilai atau ekspresi yang diperiksa. Ganti seluruh isi berkas percobaan dengan satu pemeriksaan string berikut.

```js
console.log(typeof "7");
```

JavaScript mengevaluasi `typeof "7"` sebelum meneruskan hasilnya ke `console.log`. Operator menghasilkan string berisi kata `string`. Cetak menampilkan kata itu. Tanda kutip yang membatasi teks `"7"` menentukan tipe data yang sedang diperiksa.

Tambahkan satu baris untuk number.

```js
console.log(typeof 7);
```

Prediksi kedua keluaran, lalu jalankan. Baris pertama menghasilkan `string`, kedua `number`. Untuk menelusurinya, tulis tiga tahap pada kertas.

```text
Literal "7"     diperiksa typeof     menghasilkan "string"     dicetak string
Literal 7       diperiksa typeof     menghasilkan "number"     dicetak number
```

Dalam potongan itu, kutip pada `"string"` menjelaskan bahwa hasil operator sendiri berupa teks. Pada terminal, kita melihat isinya. Ubah literal pertama ke `""` dan prediksi hasil. String kosong memiliki isi sepanjang nol karakter, tetapi tipenya tetap string. Jika mencetak string kosong tanpa `typeof`, barisnya tidak membawa karakter terlihat.

Sekarang bandingkan cara `+` bekerja pada satu kasus terbatas. Operator ini dijelaskan kembali secara lengkap pada pelajaran operator.

```js
console.log(7 + 1);
console.log("7" + "1");
```

Pada dua number, `+` menghasilkan jumlah 8. Pada dua string, ia menyambung isi menjadi `71`. Tipe memengaruhi arti operasi. Untuk variasi, coba `"7" + 1` dan amati bahwa campuran ini juga menghasilkan string `71`. Catat alasan kamu perlu memastikan tipe ketika sumbernya berasal dari formulir.

**Jeda pemahaman** · Sebelum melanjutkan, tunjukkan satu string dan satu number, jelaskan posisi kutip, lalu prediksi `typeof` untuk masing-masing tanpa membuka contoh. Jika masih tertukar, ulangi hanya subbab 2 sampai 4 dengan data berbeda.

## 5. Boolean menyatakan keputusan yang sudah bernilai benar atau salah

**Tujuan kecil** · Bedakan literal Boolean dari teks yang mengejanya.

Suatu loket dapat mempunyai status “pendaftaran dibuka”. Dalam model sederhana, status itu dinyatakan sebagai Boolean, dengan dua nilai `true` dan `false`. `true` berarti benar menurut arti status yang ditetapkan aplikasi. `false` berarti salah menurut arti yang sama. Tuliskan arti status dalam bahasa manusia sebelum menganggap nilai tertentu sebagai keputusan.

Ganti isi berkas dengan satu cetak dahulu.

```js
console.log(true);
```

Prediksi, simpan, dan jalankan. Output adalah `true`. Selanjutnya, ganti nilainya ke `false` lalu ulangi. Keduanya ditulis tanpa kutip karena sedang memakai nilai Boolean.

Setelah dua nilai itu dapat dibaca, ganti seluruh isi berkas percobaan dengan dua pemeriksaan jenis berikut.

```js
console.log(typeof true);
console.log(typeof false);
```

Kedua baris menghasilkan `boolean`. Huruf kecil pada `true`, `false`, dan nama tipe yang dilaporkan mempunyai arti. Kata `True` tanpa kutip akan dibaca sebagai identifier dan dapat menimbulkan `ReferenceError` jika nama itu tidak tersedia.

Ganti seluruh isi berkas dengan satu pasangan yang tampilannya mudah mengecoh.

```js
console.log(false);
console.log("false");
console.log(typeof false);
console.log(typeof "false");
```

Prediksi keempat baris sebelum menjalankan. Dua baris pertama sama-sama terlihat `false`. Dua berikutnya menghasilkan `boolean` dan `string`. Mengubah kutip berarti mengubah jenis data, walaupun beberapa karakter pada terminal sama.

Pada [pelajaran kondisi](../06-kondisi/TEORI.md), Boolean akan dipakai untuk menentukan langkah. Untuk sekarang, cukup buktikan tipe dan arti status yang kamu modelkan. Pemakaian `if`, operasi pembanding, dan aturan konversi akan mendapat tahapnya sendiri.

## 6. undefined menandai nilai yang belum diberikan dalam beberapa keadaan

**Tujuan kecil** · Amati nilai undefined dan bedakan dari tulisan namanya.

Kadang program belum menerima nilai yang dapat dipakai. JavaScript dapat menghasilkan `undefined` ketika suatu nilai belum tersedia melalui operasi tertentu. Kamu akan menemukannya lagi pada deklarasi variabel tanpa nilai awal di sesi berikutnya.

Pada tahap ini, ganti seluruh isi berkas percobaan untuk mengamati nilainya secara langsung tanpa memakai variabel baru.

```js
console.log(undefined);
```

Jalankan setelah memprediksi. Terminal menampilkan `undefined`. Kata ini dapat muncul sebagai hasil kerja program, bukan hanya ketika kamu sengaja mengetiknya. Perlu diketahui operasi mana yang menghasilkan nilai tersebut sebelum menafsirkan artinya dalam aplikasi.

Setelah mengenali nilai langsungnya, ganti seluruh isi berkas dengan dua pemeriksaan berikut.

```js
console.log(typeof undefined);
console.log(typeof "undefined");
```

Hasilnya `undefined` lalu `string`. Yang pertama merupakan teks hasil operator `typeof` untuk nilai undefined. Yang kedua memberi tahu bahwa karakter di dalam kutip merupakan string biasa.

Jika laporan stok belum memperoleh data, aplikasi perlu membedakan keadaan itu dari stok angka nol. Nilai nol menyatakan jumlah yang sudah diketahui. Nilai belum tersedia meminta proses memperoleh atau memeriksa data.

## 7. null menyatakan ketiadaan yang dipilih dalam kontrak

**Tujuan kecil** · Nyatakan arti null sebelum menggunakannya.

Bayangkan catatan pengunjung yang memiliki kolom pendamping. Pengunjung menyatakan datang sendiri. Aplikasi dapat menyepakati `null` untuk “pendamping memang tidak ada”. Arti bisnis ini ditentukan oleh pembuat dan pemakai data. Simbol yang sama pada aplikasi lain perlu dibaca berdasarkan kontraknya.

Kosongkan salinan percobaan, lalu ketik dua baris berikut.

```js
console.log(null);
console.log("null");
```

Kedua baris terlihat `null`, sedangkan tipe nilainya berbeda. Seperti pada Boolean, kutip menandai teks. Saat melihat output saja, kamu masih perlu memeriksa sumber nilainya.

Ada perilaku historis yang perlu dikenali ketika menggunakan `typeof`. Ganti seluruh isi salinan dengan satu baris berikut.

```js
console.log(typeof null);
```

Hasilnya `object`. Nilai `null` tetap merupakan nilai primitif dalam JavaScript. Primitif berarti nilai dasar yang berdiri sendiri, berbeda dari object yang mengelompokkan properti. Kamu belum perlu membuat object untuk percobaan ini. Perilaku operator ini dipertahankan untuk kompatibilitas. Pada tahap ini, catat hasil khususnya dan tetap gunakan arti data yang disepakati. Object serta cara memeriksa nilai secara langsung akan diajarkan kemudian.

Tiga keadaan ini menjawab kebutuhan berbeda. String kosong adalah teks yang sudah tersedia tetapi tidak memuat karakter. `null` dapat menyatakan ketiadaan yang disengaja dalam kontrak. `undefined` dapat berasal dari langkah yang belum memberi nilai. Mengubah semuanya menjadi angka nol bisa menyembunyikan perbedaan yang diperlukan petugas untuk mengambil tindakan.

## 8. Rangkai contoh setelah setiap nilai dipahami

Baca susunan berikut dan prediksi barisnya tanpa menjalankan dahulu. Di sini kamu merangkai kembali konsep yang sudah dicoba secara terpisah. Ketik pada berkas percobaan setelah setiap tahap dipahami.

```js
console.log("7");
console.log(7);
console.log(typeof "7");
console.log(typeof true);
console.log(null);
console.log(undefined);
```

Simpan dan jalankan berkas percobaanmu. Sesudah itu, bandingkan dengan [contoh acuan](01-contoh-nilai.js).

```sh
node 03-javascript-dasar/02-nilai-dan-tipe/01-contoh-nilai.js
```

Harapannya enam baris berikut.

```text
7
7
string
boolean
null
undefined
```

Untuk baris pertama dan kedua, tunjukkan apa yang membuat tipenya berbeda. Untuk baris ketiga dan keempat, jelaskan bahwa yang dicetak adalah hasil pemeriksaan tipe. Untuk dua baris akhir, buat satu contoh kontrak data yang memberi makna pada ketiadaan.

Buat tabel pribadi dengan kolom kode, jenis nilai yang diperiksa, hasil yang diprediksi, dan hasil aktual. Gunakan nilai baru, misalnya kode katalog `"012"`, jumlah buku `12`, dan status disetujui `false`. Tutup tabel contoh sebelum mengisi.

## 9. Latihan mandiri dan pemeriksaan bukti

Petugas loket memerlukan pemeriksaan jenis data formulir fiktif. Gunakan string `"42"`, number `42`, dan Boolean `false`. Dalam `mandiri-saya.js` di folder sesi, tampilkan hasil pemeriksaan tipe ketiganya dalam urutan itu, lalu cetak nilai `null` dan `undefined` pada dua baris berikutnya. Jika sudah ada pekerjaan pada berkas tersebut, pertahankan dan periksa isinya.

```sh
node 03-javascript-dasar/02-nilai-dan-tipe/mandiri-saya.js
node 03-javascript-dasar/uji-latihan.mjs 03.02
```

Tes memeriksa keluaran `string`, `number`, `boolean`, `null`, dan `undefined` untuk dataset contoh. Untuk membuktikan penggunaan konsep, pembaca perlu melihat bahwa tiga baris awal berasal dari `typeof` terhadap nilai masukan yang diminta.

Pada salinan pribadi, ubah hanya masukan Boolean menjadi string `"false"`. Prediksi baris mana yang berubah. Ulangi dengan string kosong sebagai masukan pertama. Catat mengapa hasil tipe pertama tetap string. Pulihkan dataset contoh sebelum menjalankan tes otomatis pada berkas utama.

Untuk kasus lain, buat tiga kartu informasi pengunjung tanpa memakai variabel dahulu. Tentukan literal untuk kode pengunjung, jumlah tiket, dan status konfirmasi. Tulis nilai serta pemeriksaan tipenya di berkas terpisah. Jelaskan mengapa kode yang mempunyai nol di depan dipertahankan sebagai teks. Kamu memilih data dan urutan output sendiri.

## 10. Debugging dan evaluasi

Jalankan berkas diagnosis setelah memprediksi hasil dua barisnya.

```sh
node 03-javascript-dasar/02-nilai-dan-tipe/02-debug-nilai.js
```

Program membandingkan pemeriksaan tipe `"false"` dan `false`. Jika sumber data seharusnya menyampaikan status Boolean, hilangnya perbedaan kutip dapat membuat kode memakai jenis yang keliru. Pada salinan, ganti satu nilai dan buktikan hasilnya. Cocokkan jenis yang dibutuhkan pengguna dengan jenis yang benar-benar diterima.

Jika terjadi `SyntaxError`, cari pasangan kutip. Jika `ReferenceError` menyebut `True`, periksa kapitalisasi dan apakah kamu bermaksud memakai literal `true`. Jika nomor katalog kehilangan nol di depan, periksa cara data ditulis dan aturan konversinya.

**Selesai jika** kamu dapat menjelaskan satu nilai per tipe dengan kata sendiri, menebak hasil sebelum menjalankan, memperlihatkan variasi data yang benar, dan menunjukkan instruksi yang memeriksa tipe dalam karya mandiri. Tes keluaran memberi satu bagian bukti. Penjelasan sumber dan variasi memperlihatkan alasan hasilnya.

**Remedial** · Ulangi subbab yang tipenya masih tertukar. Pisahkan selembar catatan menjadi “kode”, “arti”, dan “yang terlihat”. Gunakan [petunjuk tutor](../../30-progres-belajar/TUTOR.md) untuk satu konsep dahulu dan simpan hasil di [jurnal](../../30-progres-belajar/JURNAL.md).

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

**Rujukan** · [R08](../../.internal/research/REFERENSI.md#r08), [R09](../../.internal/research/REFERENSI.md#r09). [JavaScript.info · Data types](https://javascript.info/types), [MDN · Grammar and types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types).
