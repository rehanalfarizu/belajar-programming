# 03.06 — Pilih cabang berdasarkan kondisi

**Tujuan** · Bangun keputusan satu cabang sampai beberapa kategori, lalu jelaskan jalur yang berjalan pada setiap batas.

**Prasyarat** · [03.05 — Operator](../05-operator/TEORI.md). Kamu dapat menghasilkan Boolean dari perbandingan, membaca nilai variabel, serta membedakan assignment dan kesamaan ketat.

[Contoh skor](01-contoh-percabangan.js) menjadi pembanding setelah tutorial. Pertahankan komentar atau perubahan yang pernah kamu tulis di sana. [Diagnosis suhu](02-debug-percabangan.js) menyediakan kasus tepat batas. Kerjakan satu subbab dahulu dan tulis prediksi sebelum menjalankan.

## 1. Dari pertanyaan menjadi pemilihan pekerjaan

Program sebelumnya dapat mencetak apakah suatu syarat benar. Petugas juga membutuhkan tindakan berbeda. Skor 90 atau lebih mendapat pesan “Sangat baik”. Skor 75 sampai 89 mendapat “Lulus”. Skor di bawah 75 mendapat “Remedial”. Data latihan sudah berupa number bulat 0–100 agar kita dapat memusatkan perhatian pada cara memilih jalur.

Percabangan adalah pemilihan instruksi berdasarkan kondisi. Kondisi merupakan ekspresi yang dipakai untuk menentukan jalur. Perbandingan `score >= 90` menghasilkan Boolean yang sudah kamu kenal. Keyword `if` menghubungkan hasil pertanyaan itu dengan pekerjaan yang akan dijalankan jika benar.

Bayangkan petugas menanyakan satu syarat sebelum mengarahkan pengunjung ke loket. Ketika jawabannya belum memenuhi syarat, petugas perlu memeriksa jalur lain atau tidak melakukan tindakan khusus. Analogi ini menjelaskan urutan keputusan. Komputer tetap hanya mengikuti kondisi yang ditulis, sehingga arti kategori dan kelengkapan cakupannya harus ditentukan pembuat program.

## 2. Buat satu kondisi dengan if

Di Explorer, buat `tutorial-kondisi-saya.js` dari berkas kosong di `03-javascript-dasar/06-kondisi`. Jika nama sudah dipakai, pilih nama baru dan sesuaikan perintah. Ketik kode berikut.

```js
const score = 75;
if (score >= 90) {
  console.log("Sangat baik");
}
```

`if` adalah keyword untuk keputusan. Kurung `()` mengapit ekspresi kondisi. Operator `>=` membandingkan nilai skor dengan batas 90. Kurung kurawal `{` dan `}` membatasi blok, yaitu kelompok instruksi yang dipilih bersama. Baris cetak hanya menjadi pekerjaan ketika kondisi benar.

Spasi di awal baris cetak disebut indentasi. Ia membantu pembaca melihat instruksi yang berada di dalam blok. Kurung kurawal menentukan batas blok pada JavaScript. Mengubah indentasi saja tidak memindahkan instruksi ke luar blok. Pada latihan ini selalu tulis kurung kurawal agar susunannya terlihat.

Prediksi apakah ada output pada skor 75. Simpan dengan **⌘S**, lalu dari akar akademi di terminal jalankan.

```sh
node 03-javascript-dasar/06-kondisi/tutorial-kondisi-saya.js
```

Program selesai tanpa mencetak pesan karena `75 >= 90` bernilai `false`. Itu sesuai kode satu cabang ini. Ubah skor menjadi 90, simpan dan jalankan ulang. Pesan `Sangat baik` muncul. Pulihkan 75 setelah mencatat kedua hasil.

## 3. Pisahkan pekerjaan bersyarat dari kelanjutan program

Tambahkan satu cetak di bawah kurung kurawal penutup.

```js
console.log("Pemeriksaan selesai");
```

Sekarang program lengkap mempunyai dua lokasi cetak berikut.

```js
const score = 75;
if (score >= 90) {
  console.log("Sangat baik");
}
console.log("Pemeriksaan selesai");
```

Prediksi jumlah baris untuk skor 75 dan 90. Cetak setelah blok tetap dijalankan ketika kondisi salah. Untuk 75, hasilnya hanya `Pemeriksaan selesai`. Untuk 90, hasilnya `Sangat baik` lalu `Pemeriksaan selesai`. Pindahkan cetak terakhir ke dalam blok pada salinan dan jelaskan mengapa kedua pesan kini bergantung pada kondisi.

Satu baris kondisi tidak berarti seluruh sisa program ikut menjadi cabangnya. Telusuri pasangan kurung kurawal dan letak instruksi. Ini berguna ketika diagnosis menunjukkan pesan seolah keluar tanpa memenuhi syarat.

## 4. else memberi pekerjaan ketika kondisi tidak terpenuhi

Ganti seluruh isi berkas tutorial dengan dua jalur berikut.

```js
const score = 75;
if (score >= 90) {
  console.log("Sangat baik");
} else {
  console.log("Belum mencapai 90");
}
```

`else` berarti pekerjaan alternatif ketika kondisi pada `if` tidak terpenuhi. Ia tidak memakai kondisi kedua di dalam kurung. Satu kondisi membagi dua jalur pada contoh ini. Pada 75, output adalah `Belum mencapai 90`. Pada 90, output adalah `Sangat baik`. Hanya satu dari dua blok berjalan.

`else` bersifat opsional. Gunakan ketika kebutuhan memang mempunyai tindakan untuk jalur sebaliknya. Jika tidak ada pekerjaan khusus ketika syarat gagal, `if` saja dapat mencukupi seperti tahap awal. Jangan menambahkan kategori bisnis yang belum disepakati hanya agar semua cabang berisi pesan.

## 5. else if memeriksa kategori berikutnya setelah syarat awal gagal

Untuk tiga kategori skor, kita perlu pertanyaan berikutnya setelah batas 90 tidak terpenuhi. Ganti seluruh isi berkas dengan program berikut.

```js
const score = 75;
if (score >= 90) {
  console.log("Sangat baik");
} else if (score >= 75) {
  console.log("Lulus");
} else {
  console.log("Remedial");
}
```

`else if` menyatakan pemeriksaan berikutnya ketika jalur sebelumnya tidak dipilih. JavaScript membaca kondisi pertama dahulu. Jika benar, blok pertama berjalan dan seluruh sisa rantai dilewati. Jika salah, kondisi 75 baru dibaca. `else` terakhir tidak menguji ekspresi lagi, melainkan menangani data yang belum diterima dua syarat itu.

Prediksi output untuk 75 sebelum menjalankan. Kondisi 90 gagal, kondisi 75 benar, sehingga hasilnya `Lulus`. Tidak ada cetak `Remedial` sesudahnya. Perhatikan bagaimana dua pertanyaan menghasilkan satu kategori.

| Tahap untuk skor 75 | Hasil kondisi | Pekerjaan |
| --- | --- | --- |
| Periksa `score >= 90` | false | Lewati blok pertama |
| Periksa `score >= 75` | true | Cetak Lulus |
| Bagian sisa rantai | Tidak dievaluasi | Tidak mencetak Remedial |
| Sesudah rantai | Lanjut | Program dapat meneruskan pekerjaan lain |

Tulis jejak untuk 74,89,90 dan 100, lalu ubah satu masukan setiap eksekusi. Jelaskan bahwa batas bawah kategori Lulus berasal dari pemeriksaan 75, sedangkan batas atasnya muncul karena skor 90 atau lebih sudah diambil oleh cabang sebelumnya.

## 6. Urutan syarat yang tumpang tindih menentukan hasil

Skor 95 memenuhi `>= 75` dan `>= 90`. Karena satu rantai memilih cabang pertama yang benar, syarat yang lebih luas dapat mengambil kasus untuk kategori lebih khusus. Buat berkas kosong `diagnosis-kondisi-saya.js` di folder sesi. Jika sudah ada, pilih nama baru dan sesuaikan perintah. Ketik contoh salah terhadap kebutuhan berikut pada berkas diagnosis itu.

```js
const score = 95;
if (score >= 75) {
  console.log("Lulus");
} else if (score >= 90) {
  console.log("Sangat baik");
} else {
  console.log("Remedial");
}
```

Simpan dan jalankan dari akar.

```sh
node 03-javascript-dasar/06-kondisi/diagnosis-kondisi-saya.js
```

Harapannya dari kode salah ini adalah `Lulus`, sedangkan kebutuhan meminta `Sangat baik`. Ini kesalahan logika dengan syntax yang sah. Tukar urutan dua kategori sambil menjaga labelnya bersama syarat yang benar. Uji 95 serta 75 setelah perbaikan. Jelaskan mengapa menukar teks output saja belum memperbaiki pembagian kategori.

Cara lain adalah menyatakan rentang secara eksplisit, misalnya `score >= 75 && score < 90`. Bentuk itu dapat membantu jika rentang perlu dibaca sendiri. Untuk rantai terurut sederhana, pemeriksaan yang sudah gagal memberi sebagian informasi rentang, sehingga batas atas dapat tersirat. Pilih bentuk yang mudah ditelusuri dan tetap uji batas.

## 7. Dua if terpisah dapat melakukan dua pekerjaan

Kosongkan berkas diagnosis sebelum mengetik program berikut.

```js
const score = 95;
if (score >= 75) {
  console.log("Lulus");
}
if (score >= 90) {
  console.log("Sangat baik");
}
```

Prediksi jumlah baris. Kedua kondisi berdiri sendiri, sehingga keduanya diperiksa dan kedua pesan dicetak. Ini tepat jika dua tindakan memang harus terjadi, misalnya mencatat kelulusan dan memberi penghargaan tambahan. Untuk satu label kategori seperti tugas utama, satu rantai lebih sesuai.

Buat gambar keputusan pada kertas. Untuk rantai, setelah satu cabang dipilih, jalurnya bergabung ke kelanjutan. Untuk dua `if`, kelanjutan dari keputusan pertama tetap melewati keputusan kedua. Gambar itu perlu menunjukkan urutan kerja yang berbeda, bukan sekadar dua kotak dengan nama keyword.

## 8. Gunakan kondisi Boolean yang jelas

Ganti seluruh isi berkas tutorial dengan satu keputusan Boolean berikut.

```js
const isMember = false;
if (isMember) {
  console.log("Anggota");
} else {
  console.log("Bukan anggota");
}
```

Nilai Boolean langsung dapat menjadi kondisi. Tidak harus menulis `isMember === true` ketika tipe masukan memang Boolean sesuai kontrak. Output adalah `Bukan anggota`. Sekarang pada salinan, ubah nilai awal menjadi string `"false"`. Prediksi mengapa hasilnya menjadi `Anggota`.

JavaScript menafsirkan kondisi melalui aturan benar/salah. String yang tidak kosong dianggap benar, termasuk teks `"false"`. Istilahnya *truthy*. Nilai yang dianggap salah disebut *falsy*. Pada nilai yang sudah kamu kenal, `false`, 0,string kosong, null, undefined dan NaN termasuk falsy. Jenis lain akan dibahas sesuai kebutuhan. Menggunakan kontrak Boolean yang jelas mengurangi salah tafsir sumber formulir.

Untuk memastikan input memang Boolean, pemeriksaan jenis dan validasi data perlu dilakukan sebelum memilih tindakan aplikasi. Sesi ini memakai data yang kita tentukan. Jangan menganggap semua tulisan yang berarti “salah” bagi manusia otomatis menjadi Boolean false.

## 9. Jaga batas blok dan bedakan assignment dari pertanyaan

Deklarasi `let` serta `const` di dalam blok hanya dapat dibaca pada wilayah blok yang sesuai. Ganti seluruh isi berkas diagnosis dengan contoh berikut.

```js
if (true) {
  const message = "Dalam blok";
  console.log(message);
}
console.log(message);
```

Prediksi output sebelum mencoba. Pesan pertama tampil, kemudian `ReferenceError` terjadi karena nama `message` tidak tersedia di luar blok ini. Kurung kurawal mengelompokkan pekerjaan dan juga berperan pada wilayah nama untuk deklarasi tersebut. Jika satu hasil perlu dipakai sesudah keputusan, deklarasikan tempat hasil pada wilayah yang sesuai lalu isi pada cabang. Pemodelan lebih lanjut diperdalam pada [scope](../../05-javascript-lanjutan/04-scope-dan-closure/TEORI.md).

Jangan mengganti `===` dengan `=` saat bermaksud bertanya tentang kesamaan. Assignment melakukan perubahan nilai. Untuk mereproduksinya, ganti seluruh isi berkas diagnosis agar tidak lagi berhenti pada error scope sebelumnya. Ketik program berikut.

```js
let isMember = false;
if (isMember = true) {
  console.log("Anggota");
}
console.log(isMember);
```

Prediksi dua barisnya. Assignment memberikan true kepada nama `isMember` dan menghasilkan nilai true yang dipakai kondisi. Output adalah `Anggota` lalu `true`, walaupun nilai awalnya false. Program telah mengubah data ketika kebutuhan hanya bermaksud menanyakannya.

Ganti seluruh isi diagnosis dengan pembanding berikut, lalu simpan dan jalankan perintah diagnosis yang sama.

```js
let isMember = false;
if (isMember === true) {
  console.log("Anggota");
} else {
  console.log("Bukan anggota");
}
console.log(isMember);
```

Hasilnya `Bukan anggota` lalu `false`. Perbandingan memberi jawaban tanpa menugaskan nilai baru. Untuk kontrak Boolean, `if (isMember)` juga cukup seperti subbab 8. Pada const, upaya penugasan ulang bisa menghasilkan TypeError. Tinjau maksud instruksi dahulu, kemudian baca pesan atau hasilnya.

Kesalahan lain adalah titik koma tepat sesudah kurung kondisi. Pada `if (condition);`, titik koma membuat instruksi kosong sebagai badan kondisi. Blok sesudahnya dapat menjadi pekerjaan terpisah. Pada latihan ini, bentuk yang digunakan selalu `if (condition) { ... }` dengan isi blok yang jelas. Coba satu kesalahan pada salinan saja dan buktikan penyebab sebelum mengganti banyak bagian.

## 10. Praktikum suhu, diagnosis batas dan transfer

Panel cuaca menerima suhu bulat fiktif. Buat `mandiri-saya.js` di folder sesi dari kosong jika belum ada. Jika sudah ada, pertahankan dan review pekerjaanmu. Tampilkan tepat satu label, yaitu Panas mulai 30, Nyaman dari 20 sampai 29, dan Dingin di bawah 20. Tulis tabel keputusan dalam bahasa manusia sebelum menyusun rantai kondisi.

```sh
node 03-javascript-dasar/06-kondisi/mandiri-saya.js
node 03-javascript-dasar/uji-latihan.mjs 03.06
```

Dataset otomatis memakai 30 dan mengharapkan `Panas`. Untuk membuktikan batas serta cakupan, salin pekerjaan mandiri menjadi `variasi-kondisi-saya.js` pada folder sesi, dengan nama baru jika diperlukan. Jalankan melalui `node 03-javascript-dasar/06-kondisi/variasi-kondisi-saya.js`. Pada file itulah ubah hanya masukan sesuai tabel, simpan dan jalankan perintah variasinya.

| Suhu | Label | Alasan yang harus ditunjukkan pada jejak |
| --- | --- | --- |
| 19 | Dingin | Belum mencapai 20 |
| 20 | Nyaman | Tepat batas bawah Nyaman |
| 29 | Nyaman | Masih di bawah 30 |
| 30 | Panas | Tepat batas bawah Panas |
| 31 | Panas | Di atas batas Panas |

[Diagnosis yang disediakan](02-debug-percabangan.js) memakai `>` pada batas 30 sehingga salah pada tepat 30. Prediksi dan jalankan dengan `node 03-javascript-dasar/06-kondisi/02-debug-percabangan.js`. Perbaiki pada salinan, uji 29/30/31, lalu jelaskan perbedaan operator. Jika contoh telah diperbaiki dalam kegiatan sebelumnya, reproduksi syarat `> 30` pada salinan untuk mengulang gejalanya.

Tes stdout contoh belum membuktikan penggunaan rantai atau kebenaran seluruh batas. Tunjukkan source kondisi, urutan cabang dan satu jejak yang berubah pada data baru. Tambahkan kategori keempat pada file baru. Pilih sendiri namanya, tetapkan batas bawah 40, pertahankan kategori lain dengan rentang yang tidak saling mengambil kasus, dan buktikan semua kategori dapat dicapai. Setelah itu kerjakan [Mini Project jalur layanan](03-mini-project-layanan.md), yang memakai prioritas darurat sebelum panjang antrean.

**Selesai jika** kamu dapat menelusuri satu rantai sampai jalur yang dipilih, membedakannya dari dua kondisi terpisah, menjelaskan batas serta kontrak Boolean, dan membuat klasifikasi mandiri tanpa mengganti literal jawaban. Catat prediksi, hasil, diagnosis dan bantuan dalam [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Mulai lagi dari satu `if` dengan nilai Boolean langsung. Setelah jalurnya jelas, gunakan satu perbandingan, baru dua dan tiga kategori. [Tutor](../../30-progres-belajar/TUTOR.md) membantu satu pertanyaan dahulu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Klasifikasikan suhu fiktif dalam bilangan bulat. `30` ke atas menghasilkan `Panas`, `20` sampai `29` menghasilkan `Nyaman`, sisanya `Dingin`. Gunakan satu rantai kondisi dan cetak label pertama untuk suhu tetap `30`. Uji manual lagi dengan `19`, `20`, `29`, dan `31` lalu pulihkan `30` untuk tes. Nilai sudah berupa integer. Jalankan `node 03-javascript-dasar/06-kondisi/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/06-kondisi/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [Mini Project layanan](03-mini-project-layanan.md).

**Rujukan** · [R11](../../.internal/research/REFERENSI.md#r11), [R13](../../.internal/research/REFERENSI.md#r13). [MDN · if...else](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else).
