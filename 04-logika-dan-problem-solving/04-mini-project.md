# 04 — Mini Project · Filter iuran kegiatan

Bendahara menerima daftar catatan yang memuat nama kegiatan dan iuran dalam rupiah bulat nonnegatif. Ia perlu mengetahui total iuran dan jumlah catatan untuk satu kegiatan yang cocok persis.

**Prasyarat** · [Jejak penjumlahan](02-algoritma-keranjang/TEORI.md) dan [invarian](03-uji-asumsi-dan-invarian/TEORI.md).

Buat `mini-iuran-saya.js` dan `JEJAK-IURAN-SAYA.md` di folder modul. Mulai dari tiga catatan. Kegiatan `Baca` mempunyai iuran 5000, `Lari` 3000, dan `Baca` 0. Untuk `Baca`, keluarkan total 5000 dan jumlah catatan 2.

1. Tulis masukan, proses, dan keluaran. Buat diagram satu keputusan untuk memproses setiap catatan.
2. Tulis jejak dua penghitung. Pada setiap putaran, periksa apakah total hanya mencakup catatan yang cocok dan sudah diperiksa.
3. Buat program menggunakan kondisi dan loop yang sudah dikenal. Jalankan `node 04-logika-dan-problem-solving/mini-iuran-saya.js` dari akar akademi.
4. Uji kegiatan yang tidak ada, daftar kosong, dan daftar satu catatan cocok dengan iuran nol. Bedakan jumlah catatan dan jumlah rupiah.

| Pilihan | Data | Total rupiah | Jumlah catatan |
| --- | --- | --- | --- |
| Baca | Contoh | 5000 | 2 |
| Lari | Contoh | 3000 | 1 |
| baca | Contoh | 0 | 0 |
| Baca | Hanya catatan cocok dengan iuran nol | 0 | 1 |
| Baca | Daftar kosong | 0 | 0 |

**Variasi mandiri** · Kembangkan versi untuk menghitung sumbangan sukarela yang nilainya boleh negatif karena koreksi. Buat satu data yang menghasilkan total nol dengan dua catatan cocok bernilai berbeda. Jelaskan apa yang berubah pada kontrak serta invarian. Pertahankan versi awal untuk membandingkan jejak.

Kumpulkan perintah, keluaran, dan alasan satu skenario yang bisa membantah implementasi yang keliru. Jelaskan kenapa total nol dapat memiliki lebih dari satu penyebab.

**Langkah berikutnya** · [05 — Final Project](05-final-project.md).
