# Final Project — Strategi kualitas pemesanan

Buat suite uji untuk aplikasi pelajar sendiri, dengan kuota, sesi, dan data pemesanan. Data serta akun bersifat fiktif. Tuliskan daftar perilaku yang ingin dibuktikan, failure modes, dan tingkat tes yang tepat untuk tiap perilaku.

- Unit memeriksa nilai nol, kapasitas penuh, input invalid, dan satu aturan bisnis yang bisa berubah.
- Kontrak HTTP memeriksa status, header, badan, dan respons gagal. Integrasi membuktikan sedikitnya satu perubahan data dan satu rollback.
- Komponen dan browser memeriksa alur masuk, pemesanan, hasil, fokus, serta pesan. Tambah fixture akun lain untuk kontrol akses defensif pada data milik pengguna.
- Tes kinerja lokal memakai jumlah request terbatas, mencatat input, lingkungan, waktu dan error. Bukti aksesibilitas mencakup keyboard, label dan status yang bisa dipersepsikan.
- Buat satu reproduksi regresi dan dokumentasikan test yang menangkapnya. Tambah instruksi untuk mengulang test, sumber fixture, dan batas lingkungan.

Mulai dari tabel risiko, lanjut ke baseline dan tes kontrak, tambah satu alur browser, lalu dokumentasikan hasil. Rubrik mencakup ketepatan klaim, dapat diulang, pemisahan lingkungan, kualitas kasus tepi dan keputusan membetulkan atau menunda. Catat bukti dan tingkat bantuan di [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Modul 18 — Arsitektur perangkat lunak](../18-software-architecture/00-panduan.md).
