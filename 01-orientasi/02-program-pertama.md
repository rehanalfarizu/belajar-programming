# 02 — Tulis dan jalankan program pertama

**Tujuan** · Tulis satu instruksi JavaScript dari berkas kosong dan jelaskan bagaimana teksnya sampai ke terminal.

**Prasyarat** · [01.01](01-ruang-belajar/TEORI.md) dan `node --version` berhasil. Jalankan perintah dari folder yang terlihat saat mengetik `pwd`.

## Dari masalah ke satu baris

Kita ingin menampilkan sapaan untuk pembaca terminal. Data yang diperlukan hanya satu potong teks. Logikanya dalam bahasa manusia adalah “tampilkan teks sapaan ini satu kali”. JavaScript adalah bahasa untuk menuliskan instruksi. *Source code* atau kode sumber adalah teks instruksinya. Di sini kita menyimpan kode dalam berkas `.js` dan meminta Node.js untuk menjalankannya.

Editor menyiapkan berkas di disk. Shell di terminal membaca perintah `node` beserta alamat berkas, lalu memulai proses Node.js. Node meminta mesin JavaScript membaca aturan penulisan dan menjalankan kode. Ketika instruksi cetak berjalan, teks dikirim ke *standard output* atau keluaran standar dan terlihat di terminal. Setelah proses selesai, shell menampilkan prompt agar kamu bisa memberi perintah baru. Menyimpan dan menjalankan adalah dua tindakan yang berbeda. `⌘S` memperbarui isi berkas, sementara perintah `node` memulai eksekusi menggunakan isi yang tersimpan. [Dokumentasi Console Node.js 24.11.1](https://nodejs.org/download/release/v24.11.1/docs/api/console.html).

## 1. Jalankan satu operasi cetak

1. Di Explorer, klik kanan `01-orientasi`, pilih **New File**, ketik `program-pertama-saya.js`, lalu tekan Enter. Jika berkas itu sudah berisi pekerjaanmu, buka dan baca hasilnya dahulu. Untuk mengulang dari nol, gunakan nama baru dan sesuaikan perintahnya.
2. Di baris pertama, ketik `console.log`. `console` adalah nama objek bawaan yang menyediakan operasi tampilan dan diagnosis. Titik memilih `log`, yaitu operasi untuk menampilkan nilai.
3. Tambahkan `()` hingga seluruh isi file menjadi satu baris berikut.

```js
console.log()
```

Kurung berarti panggil operasi itu. Prediksi yang akan terlihat jika dipanggil tanpa isi. Simpan dengan **⌘S**, lalu jalankan di terminal.

```sh
node 01-orientasi/program-pertama-saya.js
```

Satu baris kosong adalah hasil pada langkah ini. Dalam perintah tadi, `node` adalah program yang dijalankan, spasi memisahkannya dari alamat berkas, dan `/` memisahkan nama folder dari nama berkas. Terminal dapat menampilkan perintah dan prompt. Keduanya berasal dari shell.

## 2. Kirim satu nilai teks

Ketik `"Halo, pembaca!"` di antara kurung. Kutip ganda membuka dan menutup satu nilai teks (*string*). Koma dan tanda seru berada di dalam kutip, sehingga keduanya merupakan bagian dari teks. Nilai yang diberikan di dalam kurung disebut *argumen*. Baris yang kamu ketik sekarang berbentuk:

```js
console.log("Halo, pembaca!")
```

Tulis prediksi output, simpan, dan jalankan perintah yang sama. Bandingkan baris keluaran dengan `Halo, pembaca!`. Kurung dan tanda kutip dipakai JavaScript untuk memahami instruksi. Isi string itulah yang dikirim sebagai output. Bandingkan dengan [contoh siap jalan](02-contoh-sapaan.js) jika hasilnya berbeda. Jalankan pembanding dengan `node 01-orientasi/02-contoh-sapaan.js`.

## Baca, telusuri, dan ubah

| Urutan | Bagian | Apa yang terjadi |
| --- | --- | --- |
| 1 | `console.log` | JavaScript menemukan operasi yang akan dipanggil. |
| 2 | `"Halo, pembaca!"` | JavaScript membentuk nilai teks dari isi kutip. |
| 3 | `(...)` | Operasi menerima nilai dan Node menulisnya ke terminal. |

Di bawah baris pertama, tambahkan panggilan kedua dengan teks `Sampai jumpa!`. Tulis urutan output sebelum menjalankan. Tukar posisi kedua baris dan prediksi lagi. Node menjalankan instruksi di berkas sederhana ini dari atas ke bawah.

## Praktik mandiri

Pengelola rak menginginkan satu baris label. Buat `label-rak-saya.js` dari berkas kosong di `01-orientasi`. Jika sudah ada hasil lama, pakai salinan atau nama baru. Masukannya satu teks yang disimpan di sumber. Prosesnya satu kali pemanggilan `console.log`, dan keluarannya hanya satu baris label. Angka `3` menjadi bagian dari teks. Tentukan posisi spasi dan tanda baca sebelum mengetik.

| Kasus | Hasil yang harus terlihat |
| --- | --- |
| Label utama | Satu baris `Rak A: 3 kotak`. |
| Variasi | Setelah mengubah isi label menjadi `Rak B: 1 kotak`, hanya baris itu yang tampil. |
| Label kosong | Panggilan dengan teks kosong tetap membuat satu baris kosong. |

Jalankan `node 01-orientasi/label-rak-saya.js`. Prediksi, simpan, dan periksa hasil setiap kasus. Kembalikan label utama setelah menguji variasi. Jika buntu, tanyakan “nilai apa yang perlu saya berikan ke `log`?” lalu bandingkan prediksi dengan hasil.

## Debugging dan tes

Pada berkas percobaan pertamamu, hapus kutip penutup dari satu baris. Simpan dan jalankan. `SyntaxError` menandakan aturan penulisan kode tidak terpenuhi. Baca baris yang ditunjukkan Node. Cocokkan kutip pembuka dan penutup, perbaiki satu karakter, lalu jalankan lagi. Jika hasil lama masih terlihat, cocokkan nama tab dengan perintah dan pastikan perubahan disimpan.

Jika pesan memakai `Cannot find module`, periksa lokasi dengan `pwd` dan ejaan nama file. Ini terjadi saat Node gagal menemukan berkas yang diminta, sebelum instruksi di dalam berkas dapat berjalan. Jika kedua masalah terasa mirip, catat nama error dan periksa apakah Node menunjukkan lokasi pada baris kode atau alamat file yang tidak ditemukan.

**Periksa pemahaman** · Tutup contoh dan jelaskan urutan dari menyimpan kode sampai teks muncul. Tunjukkan satu prediksi, hasil aktual, serta satu gejala yang kamu perbaiki. Pada tahap ini pemeriksaannya manual. Bandingkan keluaran dari berkas yang kamu ketik dengan kontrak pada tabel. Catat bukti di [jurnal](../30-progres-belajar/JURNAL.md). Langkah yang sama dipakai untuk [Mini Project pengumuman](04-mini-project.md).

**Langkah berikutnya** · [03 — Tulis catatan Markdown](markdown-jurnal.md).
