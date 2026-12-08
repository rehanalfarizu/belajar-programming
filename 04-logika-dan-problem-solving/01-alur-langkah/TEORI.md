# 04.01 — Ubah masalah menjadi urutan langkah

**Tujuan** · Tulis algoritma pendek dalam pseudocode, gambar alurnya, dan lacak hasilnya sebelum eksekusi.

**Prasyarat** · [Evaluasi JavaScript dasar](../../03-javascript-dasar/15-final-project.md).

[Pembanding](01-contoh-alur.js) · [Berkas diagnosis](02-debug-alur.js). Lakukan perubahan di berkas milikmu.

## Pahami cara kerjanya

Computational thinking adalah cara menyusun masalah supaya langkah penyelesaiannya bisa dijalankan. Dekomposisi memecah persoalan, misalnya membaca harga, menghitung total, lalu menampilkan hasil. Pengenalan pola menemukan langkah yang berulang. Abstraksi mempertahankan data penting, misalnya harga, sambil mengabaikan warna struk. Algoritma adalah urutan langkah yang cukup jelas dan berakhir. Resep adalah analogi yang baik selama ukuran dan keputusan resep dibuat eksplisit.

Tiga bagian dasar ialah input (apa yang diketahui), proses (langkah yang dilakukan), dan output (hasil). Pseudocode menulis langkah dalam bentuk terstruktur sebelum memilih sintaks. Flowchart menggambar alur. Gunakan oval untuk awal/akhir, persegi panjang untuk proses, dan belah ketupat bila ada keputusan. Untuk contoh ini gambarkan `Mulai → Baca dua harga → Jumlahkan → Tampilkan → Selesai`. Input diambil dari angka yang ditulis langsung. Operator `+` menjumlahkan kedua angka.

## Model mental — Dari kalimat ke keputusan yang bisa dijalankan

Kebutuhan “hitung total” menyebut tujuan. Kontrak menentukan nilai yang diterima dan hasilnya. Algoritma menentukan langkah yang menghasilkan nilai itu. Pseudocode adalah cara menuliskan langkah tanpa bergantung pada sintaks bahasa. Agar langkah dapat diterjemahkan, setiap benda harus punya arti dan setiap keputusan harus bisa dijawab ya atau tidak dari data yang tersedia.

Untuk harga 1.200, 2.800, dan 500, tulis “mulai total 0”, lalu “tambahkan harga setiap item pada total”. Jejak totalnya 0, 1200, 4000, 4500. Kalimat “tambahkan biaya jika perlu” belum menjadi keputusan. Tetapkan kondisi misalnya “jumlah barang lebih dari nol”. Pada data satu barang seharga nol, jumlah barang tetap 1. Pembanding berdasarkan total akan salah jika kebijakan biaya melihat keberadaan barang.

Gunakan persegi panjang untuk tindakan dan belah ketupat untuk keputusan. Ikuti setiap panah hingga keluaran. Jika dua jalur sampai ke langkah yang sama, periksa apakah keduanya membawa nilai yang dibutuhkan. Untuk jumlah tetap tiga, operasi penjumlahan langsung cukup. Gunakan loop ketika panjang daftar termasuk bagian kontrak.

## Tutorial kecil — Dari logika ke program

Buat `percobaan-saya.js` di `04-logika-dan-problem-solving/01-alur-langkah`. Simpan perubahan dan jalankan `node 04-logika-dan-problem-solving/01-alur-langkah/percobaan-saya.js` dari akar akademi setiap kali memeriksa hasil.

1. Buat tiga kolom input, proses, dan output di `alur-saya.md`. Untuk masalah dua harga 2000 dan 3000, tulis pseudocode “ambil dua harga, jumlahkan, tampilkan total”.
2. Buat `percobaan-saya.js` di folder sesi. Ketik `console.log(2000);` dan jalankan untuk memastikan masukan pertama benar. Ganti isi kurung dengan `2000 + 3000`. Prediksi hasil sebelum menyimpan dan cocokkan dengan 5000.
3. Ganti sementara harga kedua menjadi nol. Tulis kapan algoritma perlu berubah, misalnya jika biaya kemasan ditambahkan hanya untuk pesanan yang memiliki barang.

## Baca kode dan prediksi

| Langkah | Input sementara | Perubahan | Output |
| --- | --- | --- | --- |
| 1 | 2000 dan 3000 | Baca dua nilai | — |
| 2 | 2000 dan 3000 | Hitung 5000 | — |
| 3 | 5000 | Kirim ke console | 5000 |

Prediksi hasil jika harga kedua nol. Apakah langkahnya berubah? Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 04-logika-dan-problem-solving/01-alur-langkah/01-contoh-alur.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
5000
```

</details>

## Praktik terbimbing

Buat flowchart dari contoh di jurnal. Susun ulang ke kalimat pseudocode yang menjelaskan input, operasi, dan output dengan jelas. Tambahkan keputusan “jumlah barang nol?” di kertas dan gambarkan dua cabang yang dapat diuji.

## Latihan mandiri

Pesanan kantin berisi tiga nilai tetap 1200, 2800, dan 500 rupiah. Di `mandiri-saya.js`, catat pseudocode singkat, lalu buat program yang menampilkan 4500. Uji nilai ketiga nol dan prediksi perubahan. Gambarkan alur baru jika kantin mengenakan biaya hanya pada pesanan berisi barang. Jelaskan data mana yang tidak diperlukan untuk kedua rancangan.

Jalankan `node 04-logika-dan-problem-solving/01-alur-langkah/mandiri-saya.js`. Catat prediksi dan hasil. Buat pemeriksaan [seperti pada Modul 03](../../03-javascript-dasar/14-pemeriksaan-perilaku.md) untuk satu kasus batas.

Cetak total kasus utama dan total ketika nilai item ketiga diubah menjadi nol. Harapannya dua baris, `4500` dan `4000`. Jalankan `node 04-logika-dan-problem-solving/uji-latihan.mjs 04.01` dari akar akademi untuk memeriksa keluaran berkas kerja. Tulis jejak dan bukti input tetap secara terpisah.

## Debugging

Jalankan `node 04-logika-dan-problem-solving/01-alur-langkah/02-debug-alur.js` untuk mengamati gejala awal. Bandingkan output bug dengan total yang kamu hitung di kertas. Lingkari operasi yang tidak sesuai pseudocode dan perbaiki. Uji juga salah satu harga nol. Bila hitungan tangan berbeda, tulis hasil setelah setiap operasi.

## Periksa pemahaman

**Tantangan** · Tulis aturan baru untuk biaya kemasan seribu rupiah jika pesanan belum kosong. Uji di kertas dengan dua pesanan.

**Refleksi** · Data apa yang boleh diabaikan untuk menjumlahkan pesanan? Kapan data itu menjadi penting?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Tuliskan tiga kolom input, proses, output dan isi hanya satu langkah di setiap baris. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Sebuah pesanan berisi tiga harga tetap, `1200`, `2800`, dan `500` rupiah. Tulis pseudocode di komentar starter lalu tulis program yang mencetak total pada satu baris sebagai angka. Pertahankan nilai dan urutan langkah. Jika nilai ketiga diganti nol, hitung ulang prediksimu. Jalankan `node 04-logika-dan-problem-solving/01-alur-langkah/latihan.mjs`, lalu tes di bawah.

```sh
node --test 04-logika-dan-problem-solving/01-alur-langkah/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [04.02 — Gabungkan algoritma, array, dan object](../02-algoritma-keranjang/TEORI.md).

**Rujukan** · [R08](../../.internal/research/REFERENSI.md#r08), [R10](../../.internal/research/REFERENSI.md#r10).
