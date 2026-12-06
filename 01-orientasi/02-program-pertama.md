# 02 — Tulis dan jalankan program pertama

**Tujuan** · Tulis satu instruksi JavaScript dari berkas kosong dan jelaskan bagaimana teksnya sampai ke terminal.

**Prasyarat** · [01.01](01-ruang-belajar/TEORI.md) dan `node --version` berhasil. Jalankan perintah dari folder yang terlihat saat mengetik `pwd`.

## Dari masalah ke satu baris

Kita ingin menampilkan sapaan untuk pembaca terminal. Data yang diperlukan hanya satu potong teks. Logikanya dalam bahasa manusia adalah “tampilkan teks sapaan ini satu kali”. JavaScript adalah bahasa untuk menuliskan instruksi. *Source code* atau kode sumber adalah teks instruksinya. Di sini kita menyimpan kode dalam berkas `.js` dan meminta Node.js untuk menjalankannya.

1. Di Explorer, klik kanan `01-orientasi`, pilih **New File**, ketik `program-pertama-saya.js`, lalu tekan Enter.
2. Di baris pertama, ketik `console.log`. `console` adalah nama objek bawaan yang menyediakan operasi tampilan dan diagnosis. Titik memilih `log`, yaitu operasi untuk menampilkan nilai.
3. Tambahkan `()` hingga terbentuk `console.log()`. Kurung berarti panggil operasi itu. Prediksi yang akan terlihat jika dipanggil tanpa isi. Simpan dengan **⌘S**, lalu jalankan di terminal.

```sh
node 01-orientasi/program-pertama-saya.js
```

Satu baris kosong adalah hasil pada langkah ini. Dalam perintah tadi, `node` adalah program yang dijalankan, spasi memisahkannya dari alamat berkas, dan `/` memisahkan nama folder dari nama berkas. Terminal dapat menampilkan perintah dan prompt. Keduanya berasal dari shell.

4. Ketik `"Halo, pembaca!"` di antara kurung. Kutip ganda membuka dan menutup satu nilai teks (*string*). Koma dan tanda seru berada di dalam kutip, sehingga keduanya merupakan bagian dari teks. Baris yang kamu ketik sekarang berbentuk:

```js
console.log("Halo, pembaca!")
```

5. Tulis prediksi output, simpan, dan jalankan perintah yang sama. Bandingkan baris keluaran dengan `Halo, pembaca!`. Kurung dan tanda kutip dipakai JavaScript untuk memahami instruksi. Isi string itulah yang dikirim sebagai output. Bandingkan dengan [contoh siap jalan](02-contoh-sapaan.js) jika hasilnya berbeda. Jalankan pembanding dengan `node 01-orientasi/02-contoh-sapaan.js`.

## Baca, telusuri, dan ubah

| Urutan | Bagian | Apa yang terjadi |
| --- | --- | --- |
| 1 | `console.log` | JavaScript menemukan operasi yang akan dipanggil. |
| 2 | `"Halo, pembaca!"` | JavaScript membentuk nilai teks dari isi kutip. |
| 3 | `(...)` | Operasi menerima nilai dan Node menulisnya ke terminal. |

Di bawah baris pertama, tambahkan panggilan kedua dengan teks `Sampai jumpa!`. Tulis urutan output sebelum menjalankan. Tukar posisi kedua baris dan prediksi lagi. Node menjalankan instruksi di berkas sederhana ini dari atas ke bawah.

## Praktik mandiri

Pengelola rak menginginkan satu baris label. Buat `label-rak-saya.js` dari berkas kosong di `01-orientasi`. Program harus mencetak `Rak A: 3 kotak` persis satu kali dengan alat yang baru kamu pelajari. Angka 3 adalah bagian dari teks. Uji juga dengan mengganti teks menjadi label kosong dan prediksi apa yang terlihat. Kembalikan label awal. Jalankan dengan `node 01-orientasi/label-rak-saya.js`. Periksa urutan, jumlah baris, huruf besar, spasi, dan tanda baca. Jika buntu, tanyakan “nilai apa yang perlu saya berikan ke `log`?” Jelaskan kapan sebuah teks kosong masih menghasilkan baris.

## Debugging dan tes

Pada berkas percobaan pertamamu, hapus kutip penutup dari satu baris. Simpan dan jalankan. `SyntaxError` menandakan aturan penulisan kode tidak terpenuhi. Baca baris yang ditunjukkan Node. Cocokkan kutip pembuka dan penutup, perbaiki satu karakter, lalu jalankan lagi. Jika hasil lama masih terlihat, cocokkan nama tab dengan perintah dan pastikan perubahan disimpan.

Selesai jika kamu bisa mengetik instruksi dari ingatan, meramalkan jumlah dan urutan baris, serta menunjukkan satu kesalahan dan perbaikannya. Tes pada tahap ini adalah perbandingan antara output yang kamu tentukan sebelum menjalankan dan hasil yang terjadi.

**Langkah berikutnya** · [03 — Tulis catatan Markdown](markdown-jurnal.md).
