# 03.01 — Gabungkan dua instruksi tampilan

**Tujuan** · Baca satu pemanggilan `console.log`, tulis dua instruksi, dan buktikan bagaimana urutannya menentukan output.

**Prasyarat** · [Evaluasi komputer dan terminal](../../02-komputer-dan-terminal/EVALUASI.md). Kamu bisa membuat serta menyimpan berkas dan menemukan akar akademi pada terminal VS Code.

[Contoh pesan](01-contoh-pesan.js) menjadi pembanding setelah percobaanmu berjalan. [Berkas diagnosis](02-debug-pesan.js) dapat berisi perbaikan yang pernah kamu kerjakan. Gunakan salinan atau contoh reproduksi pada subbab debugging ketika ingin mengulang gejala.

## 1. Tentukan satu pekerjaan untuk program

Sebuah loket membutuhkan dua pesan. Pengunjung harus membaca sapaan dahulu, kemudian petunjuk berikutnya. Program perlu mengirim teks ke terminal dalam urutan itu. Pada tahap ini, teks ditulis langsung dalam kode dan setiap perintah akan dijalankan ketika berkas dimulai.

JavaScript adalah bahasa untuk menuliskan instruksi. Node.js menyediakan lingkungan untuk menjalankannya di komputer. VS Code menyimpan kode yang kamu ketik. Terminal menerima perintah untuk memulai Node dan memperlihatkan keluaran. Ketiganya memiliki peran yang dapat kamu periksa ketika hasil tidak muncul.

Logika bahasa manusianya pendek. Pertama tampilkan sapaan. Setelah itu tampilkan petunjuk. Kita akan membuat satu instruksi dahulu agar bisa memeriksa setiap tanda sebelum menambahkan urutan.

## 2. Buat berkas dan jalankan satu baris

Di Explorer, buka `03-javascript-dasar/01-halo-dunia`. Buat berkas kosong `tutorial-pesan-saya.js`. Jika nama itu sudah dipakai untuk karya lama, pilih nama baru dan sesuaikan perintah. Ketik baris berikut.

```js
console.log("Halo, dunia!");
```

Di dalam kutip terdapat teks yang akan ditampilkan. Kutip ganda membuka dan menutup teks. Kurung `()` membatasi nilai yang diberikan kepada operasi cetak. Pada contoh ini, nilai yang diberikan hanya satu teks. Sebuah nilai yang diberikan pada pemanggilan disebut argumen.

`console` adalah fasilitas yang disediakan Node. Titik memilih operasi `log` dari fasilitas tersebut. Nama dan kapitalisasinya harus cocok. `;` menunjukkan akhir instruksi. Pada latihan ini, pertahankan bentuk itu agar kamu mudah melihat batas antara satu instruksi dan instruksi selanjutnya.

Tulis prediksi hasil pada catatan sebelum menjalankan. Simpan dengan **⌘S**. Buka **Terminal → New Terminal** dan pastikan folder kerjanya akar akademi, lalu jalankan perintah berikut.

```sh
node 03-javascript-dasar/01-halo-dunia/tutorial-pesan-saya.js
```

Keluaran yang diharapkan adalah satu baris.

```text
Halo, dunia!
```

Pada perintah, `node` memilih program yang akan menjalankan kode. Path setelahnya menentukan berkas yang dibaca. Perintah itu ditulis pada terminal. Isi berkas `.js` menyimpan instruksi JavaScript. Cocokkan kedua tempat ketika muncul pesan tidak menemukan berkas.

Ubah hanya isi kutip menjadi `"Silakan masuk."`. Prediksi hasilnya, simpan, lalu jalankan kembali. Teks berubah karena kamu memberikan data baru kepada operasi yang sama. Pulihkan sapaan semula sebelum melanjutkan.

## 3. Tambahkan komentar yang menjelaskan maksud

**Tujuan kecil** · Amati bagian sumber yang membantu pembaca kode.

Di bawah instruksi yang sudah ada, tambahkan satu baris berikut.

```js
// Pesan berikutnya menjelaskan kegiatan belajar.
```

Dua garis miring `//` memulai komentar sampai akhir baris. JavaScript melewati isi komentar ketika melakukan pekerjaan program. Simpan dan jalankan sebelum menambah cetak berikutnya. Prediksi jumlah baris output. Hasilnya masih satu sapaan.

Komentar berguna untuk memberi konteks atau alasan yang tidak terlihat dari instruksi. Pada latihan pertama, komentar juga membantu menandai bagian yang sedang dipelajari. Jika tulisan yang ingin ditampilkan diletakkan pada komentar saja, terminal tidak menerima instruksi cetak untuk tulisan itu.

Coba memindahkan komentar ke atas sapaan. Jelaskan mengapa hasil tetap sama. Pertahankan bentuk komentar sebelum melanjutkan.

## 4. Susun dua instruksi dan telusuri urutannya

**Tujuan kecil** · Tentukan baris yang terlihat lebih dahulu.

Tambahkan instruksi berikut sesudah komentar.

```js
console.log("Saya sedang belajar.");
```

Sekarang isi lengkap percobaanmu dapat dibandingkan dengan susunan ini.

```js
console.log("Halo, dunia!");
// Pesan berikutnya menjelaskan kegiatan belajar.
console.log("Saya sedang belajar.");
```

Prediksi hasil, simpan, dan jalankan perintah yang sama. JavaScript melakukan dua pemanggilan pada contoh ini secara berurutan. Urutan hasil yang kita amati mengikuti susunan kedua instruksi. Komentar tidak menambah output. Harapannya dua baris berikut.

```text
Halo, dunia!
Saya sedang belajar.
```

| Posisi di sumber | Apa yang dilakukan | Baris yang ditambahkan ke terminal |
| --- | --- | --- |
| 1 | Memanggil log dengan sapaan | `Halo, dunia!` |
| 2 | Melewati komentar | Kosong |
| 3 | Memanggil log dengan pesan belajar | `Saya sedang belajar.` |

Dalam salinan percobaan, tukar urutan kedua pemanggilan dan tulis prediksi terlebih dahulu. Ulangi dengan komentar dipindah. Catat perubahan mana yang mengubah keluaran. Kembalikan urutan sapaan sebelum pesan belajar sesudah percobaan.

Jalankan [contoh pembanding](01-contoh-pesan.js) untuk mencocokkan urutan yang sudah kamu pahami.

```sh
node 03-javascript-dasar/01-halo-dunia/01-contoh-pesan.js
```

## 5. Kenali teks literal dan batas instruksi

**Tujuan kecil** · Jelaskan asal isi satu baris keluaran.

Teks yang ditulis langsung dalam kode disebut literal string. String merupakan jenis nilai untuk teks dan akan dipelajari lebih lanjut di [03.02](../02-nilai-dan-tipe/TEORI.md). Pada `console.log("Halo, dunia!");`, bagian literal menyiapkan data dan pemanggilan `console.log` memberikan efek keluaran. Satu baris kode seperti ini dipakai sebagai statement, yaitu instruksi program.

Bayangkan petugas membaca lembar berisi dua pesan. Urutan pada lembar membantunya memilih pesan yang ditampilkan dahulu. Dalam program nyata, JavaScript menetapkan aturan yang menentukan urutan. Ketika nanti ada percabangan atau operasi asinkron, kamu perlu memeriksa aturan tambahan tersebut. Untuk percobaan sekarang, setiap pemanggilan dibaca pada urutan yang terlihat.

Coba mengganti pemanggilan `console.log` kedua menjadi `console.log("");`. Di dalam kutip tidak ada karakter. Prediksi bahwa pemanggilan masih membuat satu baris kosong. Perhatikan posisi prompt terminal sesudah program. Pulihkan isi teks dan jelaskan perbedaan antara komentar dengan cetak string kosong.

## 6. Reproduksi satu gejala sebelum memperbaiki

**Tujuan kecil** · Bedakan gejala kode gagal dibaca dan gejala nama keliru saat eksekusi.

Buat `diagnosis-pesan-saya.js` di folder sesi agar percobaan utama tetap dapat dibandingkan. Mulai dengan kode salah berikut.

```js
console.log("Baris pertama.");
console.log("Baris kedua.);
```

Tanda kutip kedua tidak berpasangan. Simpan dan jalankan.

```sh
node 03-javascript-dasar/01-halo-dunia/diagnosis-pesan-saya.js
```

Node melaporkan `SyntaxError` sebelum instruksi dijalankan. Pesan rinci dapat memuat keterangan token yang tidak sah. Pada contoh ini, `Baris pertama.` juga belum tercetak karena sumber program tidak berhasil diurai. Catat tanda yang hilang, lalu perbaiki hanya kutip penutup. Setelah perbaikan, kedua baris dapat muncul.

Untuk gejala lain, ketik versi yang tata bahasanya sah tetapi memakai nama berbeda pada instruksi kedua.

```js
console.log("Baris pertama.");
Console.log("Baris kedua.");
```

Prediksi apakah output pertama muncul. Node dapat mencetak `Baris pertama.` dahulu, kemudian menghasilkan `ReferenceError` karena `Console` tidak tersedia pada contoh ini. Perbaiki huruf pertama menjadi `console` dan ulangi.

Pada [berkas diagnosis yang disediakan](02-debug-pesan.js), kamu mungkin sudah menyimpan perbaikan. Jalankan `node 03-javascript-dasar/01-halo-dunia/02-debug-pesan.js` untuk mengamati keadaan yang benar-benar ada. Pakai reproduksi di atas pada salinan baru untuk mengulangi kesalahan.

Jika output tidak berubah setelah kamu mengedit, simpan ulang dan cocokkan path perintah dengan nama tab. Jika muncul `MODULE_NOT_FOUND`, periksa lokasi terminal dan ekstensi berkas. Selesaikan pencarian file sebelum menganalisis instruksinya.

## 7. Buat pesan loket sendiri

Pengunjung membutuhkan dua baris, `Pendaftaran dibuka.` lalu `Ambil nomor.`. Buat `mandiri-saya.js` pada folder sesi dari berkas kosong. Jika sudah ada pekerjaanmu, baca dan pertahankan hasilnya. Gunakan dua pemanggilan cetak serta satu komentar yang menjelaskan maksud urutan. Tulis prediksi sebelum menjalankan.

```sh
node 03-javascript-dasar/01-halo-dunia/mandiri-saya.js
node 03-javascript-dasar/uji-latihan.mjs 03.01
```

Pemeriksa mencocokkan dua baris keluaran untuk kebutuhan ini. Jelaskan dari kode sumber bagian yang memuat data, operasi yang menampilkan data, dan urutan keduanya. Pada salinan, ubah pesan kedua menjadi string kosong, lalu pulihkan setelah mencatat hasil.

Untuk variasi mandiri, buat tiga pesan petunjuk pengambilan buku. Tentukan sendiri teks serta urutannya. Prediksi hasil, ketik program baru, jalankan, lalu tukar dua instruksi dan jelaskan perubahannya. Contoh loket memberi pola yang dapat kamu gunakan pada kebutuhan baru.

## 8. Evaluasi dan langkah lanjut

**Selesai jika** kamu dapat menunjuk fungsi setiap tanda pada satu pemanggilan cetak, memprediksi urutan dua baris, membedakan komentar dan output, serta mereproduksi satu kesalahan pada salinan beserta perbaikannya.

Tes keluaran memeriksa baris yang terlihat pada kebutuhan loket. Kode sumber dan penjelasanmu memberi bukti tentang cara instruksi ditulis. Bukti latihan mandiri berikutnya berasal dari pesan yang kamu rancang sendiri.

**Remedial** · Ulangi satu baris dari subbab 2 jika masih tertukar antara terminal dan editor. Ulangi subbab 4 jika urutan hasil belum dapat diprediksi. Gunakan [petunjuk tutor](../../30-progres-belajar/TUTOR.md) dan catat percobaan pada [jurnal](../../30-progres-belajar/JURNAL.md).

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Tulis program yang menampilkan dua baris, `Selamat datang!` kemudian `Saya siap berlatih.`. Input latihan berupa dua pesan tetap. Gunakan dua pemanggilan dan pertahankan tanda baca. Jalankan `node 03-javascript-dasar/01-halo-dunia/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/01-halo-dunia/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>
**Langkah berikutnya** · [03.02 — Kenali teks, angka, dan kondisi](../02-nilai-dan-tipe/TEORI.md).

**Rujukan** · [R05](../../.internal/research/REFERENSI.md#r05), [R06](../../.internal/research/REFERENSI.md#r06), [R08](../../.internal/research/REFERENSI.md#r08). [Console Node.js 24.11.1](https://nodejs.org/download/release/v24.11.1/docs/api/console.html).
