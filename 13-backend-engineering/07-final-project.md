# Final Project — Layanan inventaris komunitas

Staf inventaris menyimpan barang serta pekerjaan pemrosesan. Operator biasa bisa membaca katalog dan mengirim permintaan. Staf berizin dapat memperbarui data. Buat aplikasi lokal di folder `13-backend-engineering/inventaris-saya` dengan pendekatan terkecil yang memenuhi kontrak.

- Satu kontrak REST dengan operasi daftar, detail, tambah, ubah dan hapus. Data berasal dari fixture atau penyimpanan sederhana dengan keterbatasan terdokumentasi. Validasi tipe, panjang, ukuran, offset, batas halaman, dan urutan stabil.
- Autentikasi dan otorisasi berjalan terpisah. Uji 401, 403, kasus sah dan sesi kedaluwarsa. Gunakan data serta akun fiktif. Hindari payload, frasa masuk, dan id sesi pada log.
- Tambahkan satu pekerjaan antrean yang dapat diperiksa statusnya dan satu integrasi yang relevan. Tentukan respons untuk keadaan batas dan kapan retry aman.
- Dokumentasikan endpoint sukses serta kegagalan dengan OpenAPI, termasuk bentuk input, status, autentikasi, dan ukuran. Gunakan log terstruktur dan simpan bukti dari test runner tanpa menyimpan data sensitif.

Mulai dari satu kontrak HTTP, lanjut ke validasi dan izin, kemudian bukti operasi. Lakukan tes endpoint, kasus batas dan satu regresi yang sengaja dipicu pada salinan. Jelaskan apa yang harus berubah untuk database, deploy HTTPS, beberapa proses, dan penyimpanan file. Rubrik menilai kebenaran, batas akses dan data, kemampuan integrasi, dokumentasi dan tes yang dapat diulang. Catat bantuan pada [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Modul 14 — Database engineering](../14-database-engineering/00-panduan.md).
