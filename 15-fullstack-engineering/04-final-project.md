# Final Project — Aplikasi ruang komunitas

Bangun sistem peminjaman ruang terpadu dari berkas kosong dengan data fiktif. Pengguna dapat melihat ruang, meminta peminjaman dan membatalkan permintaan sendiri. Staf dapat meninjau permintaan sesuai aturan izin. Letakkan karya di `15-fullstack-engineering/ruang-saya`.

- Diagram meliputi komponen UI, DTO, service, repository, tabel, dan sesi. Pilih batas yang membuat error serta aturan bisa diuji. Data terhubung oleh foreign key dan daftar memiliki urutan yang ditentukan.
- Tambahkan validasi, perlakuan terhadap permintaan ganda bersamaan, batas waktu sesi dan hak akses pada tiap operasi. Permintaan berbeda tidak dapat membaca atau mengubah data pengguna lain tanpa peran yang sah.
- UI menangani keadaan memuat, kosong, validasi, dan kegagalan. Jalankan tes lintas layer untuk normal dan tepi. Pastikan satu regresi dapat ditangkap di layer yang tepat.
- Tulis migrasi, data seed fiktif, kontrak endpoint, petunjuk instalasi, contoh variabel tanpa kredensial, dan langkah pemulihan. Jelaskan keputusan antara modul dalam satu aplikasi dan layanan terpisah.
- Ukur satu rute sederhana dan dokumentasikan kapasitas serta batas pengukuran. Tunjukkan satu skenario perbaikan berbasis bukti tanpa menambah arsitektur dini.

## Tahapan dan bukti penerimaan

1. Tetapkan aturan slot, data peserta dan hak staf dari [kontrak API dan izin](02-kontrak-dan-integrasi/TEORI.md). Susun skema, seed dan tes aturan sebelum membangun fitur pengelolaan.
2. Bangun satu irisan pesan dan lihat. Buktikan data bertahan setelah reload. Terapkan validasi serta unik pada database ketika diminta oleh kontrak.
3. Tambahkan pembatalan dengan skenario dua akun. Pastikan request pengguna B terhadap pemesanan A ditolak sesuai kontrak dan data A tetap ada.
4. Lakukan tes rilis lokal, catat rencana migrasi dan pemulihan, ukur rute pada workload sintetis, lalu tulis petunjuk yang bisa dilakukan pembaca lain.

| Skenario | Bukti minimum |
| --- | --- |
| A memesan satu slot sah | 201, ID baru muncul pada daftar A, dan satu baris tersimpan |
| Dua permintaan A untuk slot yang sama | Satu berhasil, satu konflik sesuai kebijakan, dan hanya satu baris baru |
| B mencoba mengubah pemesanan A | Ditolak, tampilan menunjukkan hasil, dan baris A bertahan |
| Masukan tidak lengkap | Respons validasi, tanpa perubahan data |
| Penyimpanan tidak tersedia | UI memberi pesan jelas dan log menyertakan ID permintaan tanpa kredensial |

**Variasi mandiri** · Ubah satu aturan menjadi perpanjangan sesi dengan audit. Tulis ulang kebutuhan serta tes dan jelaskan keputusan terkait akses, migrasi schema, dan rollback. Kriteria kualitas harus memuat definisi data sintetis, versi runtime, kondisi pengukuran, serta cara pembaca mengulangi hasil.

Buat satu irisan terlebih dahulu, verifikasi, lalu perluas kemampuan. Rubrik menilai perilaku, keamanan akses, integritas data, kualitas tes, struktur yang beralasan, dan kemampuan penguji lain mengulang proses. Catat bantuan di [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Modul 16 — Rekayasa perangkat lunak](../16-software-engineering/00-panduan.md).
