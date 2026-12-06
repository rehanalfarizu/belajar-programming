# Final Project — Lifecycle pemesanan ruang

Pengelola membutuhkan database untuk daftar ruang dan pemesanan dengan angka kapasitas yang terjaga. Gunakan data sintetis dan database latihan khusus. Tulis migrasi, skema ERD, query, tes dan catatan operasi di `14-database-engineering/pemesanan-saya`.

- Buat tabel ruang, pemesan, dan pemesanan. Gunakan kunci utama, foreign key dan constraints. Sediakan data dengan ruang tidak terpakai, pemesan yang mempunyai beberapa record, dan dua jadwal yang berbatas waktu.
- Tampilkan pemesanan per hari dan sisa kapasitas. Operasi yang mengubah dua tabel sekaligus harus atomik. Uji gagal di tengah, rollback, dan kompetisi dua transaksi pada kapasitas terakhir.
- Ukur rencana query, ukuran sebelum/sesudah index, dan sampel paling sedikit dua ukuran data. Bandingkan cara menangani daftar dengan SQL serta Prisma atau Drizzle. Pantau jumlah query agar tidak terjebak N+1.
- Tetapkan masa simpan dan cara mengarsip. Buktikan dump dan restore ke database kosong terpisah melalui hitungan serta sampel yang dapat diperiksa. Tulis proyeksi ukuran, frekuensi cadangan, dan waktu pemulihan yang diukur.

Selesaikan desain, migrasi dan fixture terlebih dulu. Kemudian tambahkan query, transaksi dan uji negatif. Tutup dengan pengukuran, perbandingan, pemulihan serta dokumentasi. Rubrik menilai integritas, hasil query, perilaku transaksi, bukti biaya, dan keberhasilan pemulihan. Catat bantuan di [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Modul 15 — Integrasi full-stack](../15-fullstack-engineering/00-panduan.md).
