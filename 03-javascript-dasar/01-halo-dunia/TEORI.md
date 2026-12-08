# 03.01 — Gabungkan dua instruksi tampilan

**Tujuan** · Uraikan setiap bagian console.log dan prediksi urutan dua baris.

**Prasyarat** · [Evaluasi komputer dan terminal](../../02-komputer-dan-terminal/EVALUASI.md).

[Pembanding JavaScript](01-contoh-pesan.js) · [Berkas diagnosis](02-debug-pesan.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

Programming berarti merumuskan langkah agar komputer bisa mengerjakan tugas. Program terdiri dari instruksi. Syntax adalah aturan penulisannya. Statement adalah satu instruksi dalam program, sedangkan expression adalah bagian yang menghasilkan nilai. Pada `console.log("Halo, dunia!");`, string `"Halo, dunia!"` menghasilkan nilai teks. `console` tersedia di Node dan `.log` memilih operasi untuk menulis keluaran. Tanda kurung mengirim nilai ke operasi itu. Tanda titik koma menutup statement. Tanda kutip menandai batas teks. Tanda kutip tersebut tidak ikut dicetak.

Pada baris itu, `console` dan `log` adalah identifier atau nama pengenal. Nama `console` menunjuk kumpulan operasi tampilan. Titik memilih operasi `log` dari kumpulan itu. String di antara tanda kutip adalah literal, yaitu nilai yang langsung ditulis. Pemanggilan `console.log(...)` adalah ekspresi. Saat dipakai sebagai satu statement, efeknya adalah menulis ke terminal. Alur membaca keputusan ini dari nilai teks ke pemanggilan membantu menjelaskan asal output.

Bayangkan dua pesan yang dikirim ke papan pengumuman. Baris kedua dijalankan setelah pertama dalam contoh sinkron ini. Komentar yang dimulai `//` ditujukan untuk pembaca kode. Node melewatinya. Saat tanda kutip rusak, Node gagal membaca sintaks sebelum menjalankan kedua instruksi.

## Bagaimana satu baris menjadi keluaran?

Setelah menerima alamat berkas, Node membaca sumber dan JavaScript membentuk struktur instruksinya. Pada `console.log("Halo, dunia!");`, nilai teks disiapkan dahulu, lalu operasi dipanggil dengan nilai itu. Keluaran terlihat karena pemanggilan memiliki efek pada terminal. Pada instruksi kedua, proses yang sama diulang dengan nilai baru. Perbedaan ini penting ketika kelak sebuah fungsi hanya mengembalikan hasil dan bagian lain yang menampilkannya.

Kesalahan sintaks dan kesalahan saat eksekusi muncul pada tahap berbeda. Kutip tanpa pasangan membuat sumber gagal dibaca. Jika sumber dapat dibaca tetapi sebuah nama yang dipakai tidak terdefinisi, program bisa sudah mencetak instruksi sebelumnya. Coba prediksi urutan gejalanya pada salinan sederhana sebelum membaca nomor baris.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/01-halo-dunia` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/01-halo-dunia/percobaan-saya.js`.

1. Untuk papan pengumuman, siapkan teks `Halo, dunia!` dan `Saya sedang belajar.`. Ketik satu pemanggilan `console.log("Halo, dunia!");`. Simpan, jalankan, dan periksa satu baris.
2. Di bawahnya ketik `// Komentar ini dilewati saat program berjalan.`. Dua garis miring membuka komentar satu baris. Prediksi apakah komentar menambah baris output sebelum menguji.
3. Ketik pemanggilan kedua dengan teks kedua. Prediksi urutannya, jalankan, lalu balik posisi kedua pemanggilan. `;` menutup setiap statement. Identifikasi bagian yang menjadi ekspresi dan bagian yang membuat efek tampilan.

## Baca kode dan prediksi

| Langkah | Nilai dibaca | Efek |
| --- | --- | --- |
| 1 | `"Halo, dunia!"` | Baris pertama ditulis |
| 2 | Komentar | Dilewati |
| 3 | `"Saya sedang belajar."` | Baris kedua ditulis |

Prediksi output dan urutannya. Apa perubahan hasil jika dua statement ditukar? Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 03-javascript-dasar/01-halo-dunia/01-contoh-pesan.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
Halo, dunia!
Saya sedang belajar.
```

</details>

## Praktik terbimbing

Di berkas percobaanmu, ganti hanya isi kutip pada satu baris, simpan, lalu jalankan ulang. Pulihkan teks pada salinanmu setelah mencatat hasil.

## Latihan mandiri

Sebuah loket perlu menampilkan `Pendaftaran dibuka.` lalu `Ambil nomor.`. Buat `mandiri-saya.js` di folder ini. Cetak dua baris persis, sisipkan satu komentar yang menerangkan satu asumsi. Uji versi dengan baris kedua berisi string kosong. Periksa jumlah dan urutan, lalu pulihkan teks awal. Jelaskan mengapa komentar bisa dipindah tanpa mengubah output.

Jalankan `node 03-javascript-dasar/01-halo-dunia/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

### Cek keluaran dari berkasmu

Jalankan tes setelah memulihkan data loket. Harapannya dua baris, `Pendaftaran dibuka.` dan `Ambil nomor.`. Tes membaca keluaran, dan keberadaan serta kegunaan komentar diperiksa dengan membaca kodemu.

Dari akar akademi, jalankan pemeriksaan terhadap `mandiri-saya.js` yang kamu buat.

~~~sh
node 03-javascript-dasar/uji-latihan.mjs 03.01
~~~

## Debugging

Jalankan `node 03-javascript-dasar/01-halo-dunia/02-debug-pesan.js` untuk mengamati gejala awal. Baca nama `SyntaxError` dan nomor baris. Cari bagian yang membuat parser kehilangan akhir string. Tulis perbaikan di salinan debugging milikmu. Jalankan ulang dan pastikan dua pesan tampil. Jika tidak ada teks sama sekali, cek apakah kamu menjalankan file yang tepat.

## Periksa pemahaman

**Tantangan** · Cetak sebuah kalimat yang memuat tanda kutip ganda dengan membungkus string memakai kutip tunggal.

**Refleksi** · Mengapa satu kesalahan sintaks bisa menghentikan baris yang tampak benar?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Salin satu baris contoh ke kertas. Tandai mana bagian teks dan mana batas sintaksnya. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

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

**Rujukan** · [R05](../../.internal/research/REFERENSI.md#r05), [R06](../../.internal/research/REFERENSI.md#r06), [R08](../../.internal/research/REFERENSI.md#r08).
