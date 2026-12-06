# Final Project — Atur pengiriman di lingkungan kampus

Petugas menerima permintaan pengiriman dan perlu menentukan rute, prioritas, serta jumlah minimum paket untuk memenuhi muatan. Buat fungsi yang dapat diuji di `06-struktur-data-dan-big-o/pengiriman-saya`. Gunakan JavaScript dan data sintetis. Tunjukkan pilihan struktur berdasarkan beban dan kontrak.

| Kebutuhan | Kontrak dan data contoh |
| --- | --- |
| Rute | Jalur dua arah tanpa bobot. A–B, A–C, B–D, dan E terisolasi. `distance(A,D)` adalah 2, `distance(A,A)` adalah 0, `distance(A,E)` adalah `null`. Siklus tambahan tidak boleh membuat eksekusi berulang selamanya. |
| Prioritas | Permintaan `R1` prioritas 4, `R2` 1, `R3` 1. Keluarkan `R2`, `R3`, lalu `R1`. Angka kecil lebih dulu dan waktu masuk memecahkan hasil seri. Setelah kosong, pengambilan mengembalikan `null`. |
| Muatan | Pilihan ukuran `[1,3,4]` tersedia berulang. Muatan 6 membutuhkan 2 paket, muatan 0 membutuhkan 0. Dengan `[2,4]`, muatan 3 menghasilkan `null`. |
| Bukti biaya | Ukur jumlah kunjungan simpul, perbandingan pengambilan prioritas, dan jumlah sel muatan yang dihitung. Nyatakan ukuran input dan dua set data sintetis yang berbeda. Jelaskan batas waktu dan memori untuk kasus yang kamu pilih. |

Tahap pertama merumuskan bentuk input, hasil absen, urutan, dan penjelasan biaya. Tahap kedua membuat satu algoritma dan menjalankan minimal tiga tes per operasi. Tahap terakhir membuat demo lokal terpisah dari fungsi inti. Tulis sebuah kondisi yang menyebabkan baseline keliru, run tes untuk menangkapnya, lalu pulihkan.

Evaluasi proyek menilai semua kontrak normal dan tepi, jejak yang cocok dengan hasil, data awal yang dijaga atau perubahan yang didokumentasikan, serta bukti biaya beserta trade-off. Pada README, sertakan satu perintah demonstrasi dan satu perintah pengujian yang dapat dijalankan dari akar akademi. Catat tingkat bantuan dan hasil di [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Evaluasi struktur data dan algoritma](EVALUASI.md).
