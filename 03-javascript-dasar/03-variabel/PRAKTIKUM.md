# Praktikum 03.03 · Rekap kursi lokakarya

**Tujuan** · Buat program dari berkas kosong yang menyimpan nama sesi, menampilkan jumlah kursi awal, dan memperbarui jumlah kursi setelah pemesanan.

**Prasyarat** · [Teori let dan const](TEORI.md). Sebelum mulai, coba jelaskan dari ingatan apa yang dilakukan sisi kanan penugasan dan mengapa urutan cetak memengaruhi hasil.

## Briefing

Pengelola lokakarya menyediakan dua sesi. Ia membutuhkan ringkasan terminal untuk membandingkan kapasitas awal dan jumlah kursi yang masih tersedia. Data dicatat langsung dalam kode. Buat ringkasan dalam satu kali eksekusi dengan format yang tetap, supaya pengelola bisa membandingkan dua sesi dengan cepat.

| Data | Sesi Pagi | Sesi Sore |
| --- | --- | --- |
| Nama sesi | Pagi | Sore |
| Kursi awal | 6 | 2 |
| Kursi dipesan | 2 | 2 |
| Kursi tersisa | 4 | 0 |

## Kontrak dan batas

- Keluarkan nama, jumlah awal, lalu sisa untuk masing-masing sesi. Setiap nilai memakai satu baris. Cetak Pagi sebelum Sore.
- Nama sesi tetap sepanjang program. Gunakan `const` untuk nilai yang tetap dan `let` untuk jumlah yang akan kamu perbarui.
- Hitung sisa dari data awal dan jumlah dipesan. Gunakan angka bulat nonnegatif. Jumlah dipesan pada latihan ini paling banyak sebesar jumlah kursi awal.
- Gunakan JavaScript dasar dan `console.log`. Data tersimpan dalam berkas. Penanganan data tidak sah akan dibahas saat belajar kondisi.

Untuk data contoh, kontrak keluarannya adalah:

~~~text
Pagi
6
4
Sore
2
0
~~~

## Pengerjaan bertahap

1. Di `03-javascript-dasar/03-variabel`, buat `mandiri-saya.js`. Jika berkasnya sudah berisi pekerjaanmu, pertahankan hasil itu dan baca isinya dahulu. Salinan percobaan boleh dibuat dengan nama lain. Tes acuan memeriksa `mandiri-saya.js`.
2. Tulis terlebih dahulu data masuk, operasi, dan urutan cetak dalam bahasa Indonesia. Mulai dengan sesi Pagi. Prediksi tiga barisnya, ketik kodemu, simpan dengan **⌘S**, lalu jalankan.
3. Tambahkan sesi Sore. Tentukan nama yang mudah dibaca. Prediksi apa yang terjadi ketika jumlah dipesan sama dengan jumlah awal, lalu jalankan lagi.
4. Buat tabel jejak singkat untuk satu sesi dengan kolom nilai awal, perubahan, sisa, serta urutan cetak. Bandingkan dengan output aktual.

Dari akar akademi, jalankan:

~~~sh
node 03-javascript-dasar/03-variabel/mandiri-saya.js
~~~

## Uji dan diagnosis

| Kasus | Perubahan dan hasil teramati |
| --- | --- |
| Normal | Data contoh memberi enam baris sesuai kontrak. |
| Batas habis | Sesi Sore memiliki sisa `0`, dan nama serta jumlah awal tetap tampil. |
| Belum ada pesanan | Pada salinan, ubah jumlah dipesan Pagi menjadi `0`. Sisa Pagi menjadi `6`. Hasil Sore tetap sama. |
| Variasi data | Pada salinan, ubah kapasitas awal Pagi menjadi `7` dan biarkan jumlah dipesan `2`. Pastikan baris awal dan sisa Pagi ikut berubah. |

Untuk data contoh, periksa juga dengan perintah berikut. Alat tes sudah disediakan dan menjalankan berkas hasil kerjamu. Kode tes dapat dipelajari setelah modul pengujian.

~~~sh
node --test 03-javascript-dasar/03-variabel/uji-mandiri.test.mjs
~~~

Jika tes menyebut berkas tidak ditemukan, periksa nama folder dan ekstensi `.js`. Jika hasilnya tertukar, cocokkan panggilan `console.log` dengan urutan baris pada kontrak. Jika nama yang seharusnya tetap mengalami penugasan ulang, baca jenis error dan periksa deklarasinya. Setelah menguji variasi, jalankan tes otomatis pada berkas dengan data contoh. Catat satu gejala, satu dugaan, satu perubahan kecil dan hasil uji ulang.

## Pemeriksaan logika setelah tes keluaran

Pemeriksa otomatis menjalankan dataset contoh pada `mandiri-saya.js`. Enam baris yang cocok menunjukkan hasil pada dataset itu. Untuk menilai perhitungan, baca source dan lakukan variasi di salinan. Kotak yang sudah pernah kamu isi tetap menjadi catatan pengerjaanmu. Periksa bukti baru di bawah ketika mengulang penguasaan.

1. Tunjukkan deklarasi nama sesi dan alasan nilainya tetap. Tunjukkan dari mana kapasitas dan jumlah dipesan dibaca. Lingkari ekspresi yang menghitung sisa. Jika menggunakan nilai awal serta nilai akhir terpisah, jelaskan mengapa keduanya dibutuhkan.
2. Bedakan inisialisasi dan penugasan ulang pada kodenya. Untuk membuktikan penugasan ulang, buat `assignment-kursi-saya.js` sebagai versi kedua dengan satu jumlah saat ini yang dibaca, diperbarui, lalu dibaca lagi. Pertahankan versi laporan yang sudah dibuat. Simpan dan jalankan versi kedua dengan `node 03-javascript-dasar/03-variabel/assignment-kursi-saya.js`. Tunjukkan nilai sebelum serta sesudah assignment.
3. Uji dataset baru pada salinan tanpa mengganti hasil yang dicetak secara langsung. Tulis prediksi, ubah hanya masukan, simpan dan jalankan. Bawa kedua keluaran ketika meminta review.

| Kasus | Awal Pagi | Dipesan Pagi | Awal Sore | Dipesan Sore | Sisa Pagi | Sisa Sore |
| --- | --- | --- | --- | --- | --- | --- |
| Contoh | 6 | 2 | 2 | 2 | 4 | 0 |
| Belum ada pemesanan | 6 | 0 | 2 | 0 | 6 | 2 |
| Kapasitas berbeda | 7 | 2 | 5 | 1 | 5 | 4 |
| Tidak ada kursi sejak awal | 0 | 0 | 2 | 2 | 0 | 0 |

Pada setiap kasus, enam baris tetap memuat nama sesi, nilai awal dan sisa. Pertanyaan review adalah mengapa nilai tertentu berubah, di baris mana nilai baru dihitung, dan nilai mana yang tetap tersedia sesudahnya. Jika output hanya berisi literal `4` dan `0`, dataset baru akan menyingkap bahwa hubungan dengan data masuk belum dinyatakan.

Untuk transfer, pengelola bengkel mencatat dua jenis kupon. Tentukan dua nama, stok awal dan jumlah dipakai yang berbeda dari tabel. Buat program dari berkas kosong pada salinan kerja baru. Tulis satu kasus habis dan satu kasus tidak ada pemakaian. Jelaskan pilihan `let` atau `const` serta satu kesalahan penamaan yang kamu diagnosis. Kebutuhan kupon mempunyai pola serupa, sementara data dan rancangan namanya kamu tentukan sendiri.

## Referensi cepat

| Yang ingin dilakukan | Sintaks atau alat yang sudah dipakai |
| --- | --- |
| Memberi nama yang tetap | `const namaSesi = "Pagi";` |
| Menyimpan jumlah yang akan berubah | `let jumlahKursi = 6;` |
| Membaca nilai saat ini | `console.log(jumlahKursi);` |
| Memeriksa perbedaan | Bandingkan tabel jejak, urutan cetak, dan hasil tes. |

## Checklist dan evaluasi

- [x] Enam baris sesuai kontrak dan tes otomatis lulus pada data contoh.
- [x] Kasus batas dan satu variasi diuji. Saya bisa menjelaskan baris mana yang berubah dan mengapa.
- [x] Saya menghitung sisa dari data yang tersimpan dan dapat menunjukkan urutan pembacaan serta penugasan.
- [x] Saya mencatat satu diagnosis atau satu kesalahan yang saya antisipasi, beserta cara membuktikannya.

Jelaskan dua hal pada [jurnal](../../30-progres-belajar/JURNAL.md). Mengapa ketersediaan perlu dibaca sebelum diperbarui? Kapan menyimpan kursi awal dan kursi tersisa dalam dua nama tetap lebih membantu? Bawa pola “tampilkan keadaan awal, terapkan aturan, periksa hasil” ke [Mini Project anggaran stiker](../05-operator/03-mini-project-harga.md) ketika prasyarat lainnya sudah dikuasai.

[Kembali ke teori dan sesi berikutnya](TEORI.md).
