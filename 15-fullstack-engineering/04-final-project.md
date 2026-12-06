# Final Project — Aplikasi ruang komunitas

Bangun sistem peminjaman ruang terpadu dari berkas kosong dengan data fiktif. Pengguna dapat melihat ruang, meminta peminjaman dan membatalkan permintaan sendiri. Staf dapat meninjau permintaan sesuai aturan izin. Letakkan karya di `15-fullstack-engineering/ruang-saya`.

- Diagram meliputi komponen UI, DTO, service, repository, tabel, dan sesi. Pilih batas yang membuat error serta aturan bisa diuji. Data terhubung oleh foreign key dan daftar memiliki urutan yang ditentukan.
- Tambahkan validasi, perlakuan terhadap permintaan ganda bersamaan, batas waktu sesi dan hak akses pada tiap operasi. Permintaan berbeda tidak dapat membaca atau mengubah data pengguna lain tanpa peran yang sah.
- UI menangani keadaan memuat, kosong, validasi, dan kegagalan. Jalankan tes lintas layer untuk normal dan tepi. Pastikan satu regresi dapat ditangkap di layer yang tepat.
- Tulis migrasi, data seed fiktif, kontrak endpoint, petunjuk instalasi, contoh variabel tanpa kredensial, dan langkah pemulihan. Jelaskan keputusan antara modul dalam satu aplikasi dan layanan terpisah.
- Ukur satu rute sederhana dan dokumentasikan kapasitas serta batas pengukuran. Tunjukkan satu skenario perbaikan berbasis bukti tanpa menambah arsitektur dini.

Buat satu irisan terlebih dahulu, verifikasi, lalu perluas kemampuan. Rubrik menilai perilaku, keamanan akses, integritas data, kualitas tes, struktur yang beralasan, dan kemampuan penguji lain mengulang proses. Catat bantuan di [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Modul 16 — Rekayasa perangkat lunak](../16-software-engineering/00-panduan.md).
