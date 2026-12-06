# Audit struktur dan kurikulum

Audit sebelum migrasi, 2026-12-03. Inventaris mencakup 208 berkas sumber dan dokumen milik proyek, termasuk berkas yang belum dilacak Git. Dua direktori dependensi npm terpisah diperiksa sebagai instalasi lab. Tidak ditemukan direktori pembelajaran kosong atau berkas sumber yang identik secara byte. Pemeriksaan isi mencakup perintah, target, kerja mandiri, prediksi, debugging, tes, tautan, progres, proyek, referensi dan pengaturan workspace.

| Temuan awal | Bukti dan dampak | Penanganan |
| --- | --- | --- |
| Teori, praktikum, dan proyek memiliki pohon dan nomor berbeda | Modul pencarian dan banyak materi JavaScript membutuhkan perpindahan antarpohon. Urutan ID lawas tidak cocok dengan urutan modul. | Satukan berkas di bawah topik. Pertahankan padanan lokasi dan ID. |
| POSIX path dan laboratorium benchmark mengandalkan lokasi lama | Tes path pemula memuat dua path lama. Skrip ukur Big O mengimpor contoh pencarian dari folder saudara. | Sesuaikan path, tes, dan navigasi. Verifikasi setelah migrasi. |
| Sebagian implementasi sudah dapat dipakai | Seluruh 27 sesi memiliki teori, prediksi, latihan dan tes. Orientasi dan path memakai prosedur debug manual. Lab web, TypeScript, HTTP/Express dan YAML memiliki instruksi khusus. | Pertahankan karya dan tes relevan. Cocokkan fondasi serta prasyarat yang sebenarnya. |
| Cakupan belum selesai | Modul Git, SQL, Rust, banyak struktur data dan modul lanjutan masih memiliki topik terencana. B–E dan capstone berupa rancangan proyek. | Catat status berdasar bukti. Simpan rancangan internal hingga implementasi sesuai urutan. |
| Evaluasi belum konsisten per modul | Ada rubrik per sesi dan satu checkpoint dasar lintas bidang. Bukti proyek dan penjelasan kompetensi per modul belum seragam. | Tempatkan evaluasi tahap dan proyek di panduan modul. |
| Validator memeriksa contoh dan tautan, tetapi prasyarat lama hanya berupa urutan ID global | Baseline menjalankan 27 contoh, memeriksa 816 tautan, dan meluluskan baseline regresi F. Belum ada pemeriksaan ko-lokasi, modul yang belum ada, tautan urutan timbal balik, atau semua kontrak tes. | Perluas validator yang sudah ada. Pisahkan kegagalan starter dari kerusakan runner. |
| Risiko kehilangan karya | Selain berkas Git awal, pohon pembelajaran masih lokal dan belum dilacak. | Inventaris checksum sebelum dan sesudah pemindahan. Pindahkan direktori secara langsung dan hindari reset atau pembersihan Git. |

Cakupan spesifikasi utama, tambahan engineering, penguasaan bahasa/framework, dan koreksi struktur tetap dicatat dalam [matriks](CAKUPAN.md). Bukti validasi setelah perubahan dicatat pada [status](BUILD-STATUS.md).

## Audit refaktor pedagogis

Pada 3 Desember 2026, Git melacak tiga berkas pada awal sesi. Perubahan lokal sudah ada pada README dan `.gitignore`, sedangkan hampir seluruh materi masih berstatus lokal dan belum terlacak. Snapshot 329 berkas dan daftar SHA-256 dibuat dalam ruang kerja sesi sebelum perubahan. Baseline Node.js 24.11.1 dan npm 11.6.2 menjalankan 49 contoh, memeriksa 1.183 tautan lokal, serta meluluskan tes regresi F. Empat lab beralat khusus diperiksa strukturnya. Audit kesiapan mencakup modul yang memiliki folder, manifest sesi, navigasi, peran berkas, latihan, proyek, dan hubungan dengan prasyarat.

| Modul dan artefak saat audit | Temuan yang memengaruhi jalur | Penanganan |
| --- | --- | --- |
| 01 · 1 sesi dan panduan Markdown | Pintu masuk memulai dari contoh ESM dan tes otomatis. Pelajar belum diajari membuat sumber sendiri. | Orientasi, berkas `.js` pertama, Markdown, dua proyek, dan evaluasi. |
| 02 · 3 sesi dan evaluasi | Latihan path, proses, dan biner langsung bergantung pada berkas `.mjs` dan API baru. Belum ada proyek modul. | Pecah menjadi tutorial path, PID, sampel memori, nilai biner, dan byte. Tambahkan proyek dengan verifikasi terminal. |
| 03 · 13 sesi dan dua folder proyek | Contoh ada, tetapi praktik umumnya mengubah berkas yang jadi. Proyek lama meminta prasyarat 04 atau bantuan melalui antarmuka modul. | Contoh berurutan dari berkas kosong, pembanding dan diagnosis `.js`, latihan baru, Mini Project per kelompok, pemeriksaan perilaku, dan Final Project mandiri. |
| 04 · 3 sesi | Ada pseudocode, trace, invarian, dan checkpoint lintas modul. Perlu latihan membangun algoritma dari nol, penutupan proyek, dan navigasi. | Bangun berdasarkan prasyarat 03. |
| 05 · 14 sesi | Pendalaman tersedia, tetapi alur awal langsung masuk ESM dan latihan ekspor. Evaluasi ada dan proyek penutup perlu dikembangkan. | Ajarkan batas modul, format, dependensi, dan perangkat tes secara bertahap. Lanjutkan progresi modul dan verifikasi tiap contoh. |
| 06 · 14 sesi, evaluasi, dan CLI A | Area DSA memiliki contoh dan latihan. CLI A mengandalkan pengajaran Bash dari 21. | Buat proyek DSA yang bisa ditutup dengan prasyarat 06. Pertahankan A sebagai laboratorium integrasi. |
| 10 · 1 lab | HTML/CSS/DOM digabung sebelum 08–09 dibangun. | Pertahankan draf hingga prasyarat siap. |
| 11 · 1 lab | Kompilasi strict dan tipe tersedia, tutorial prasyarat serta proyek bertahap belum lengkap. | Pertahankan draf dengan lockfile dan kontraknya. |
| 13 · 1 lab | Backend dan Express langsung dipaparkan bersama berkas teknis. | Mulai kembali dari client, request, dan HTTP bawaan. Tempatkan lab lama setelah rute dan pengujian diajarkan. |
| 16 · Proyek F | Ada baseline refactoring. Modul kebutuhan dan desain belum utuh. | Pertahankan baseline dan proyek. |
| 21 · 1 lab | Argumen Bash ada, OS/jaringan dan pengukuran lanjutan belum utuh. | Pertahankan draf hingga prasyarat siap. |
| 22 · 1 lab | YAML ada, instalasi/operasi dan deployment belum tersedia sebagai modul. | Pertahankan draf dan jadwalkan sesudah 21. |
| 30 · Progres belajar | Panduan meminta pelajar mengedit pintu masuk. | Simpan posisi dan bukti di jurnal. |
| 07–09, 12, 14–15, 17–20, 23–29 · belum ada folder | Bidang terdaftar di spesifikasi dan matriks. | Bangun sesuai urutan tanpa membuat folder pengisi nomor. |

Gunakan [matriks](CAKUPAN.md) untuk status modul terbaru, [status pembangunan](BUILD-STATUS.md) untuk bukti eksekusi, dan [titik lanjut](NEXT-ACTION.md) untuk tindakan berikutnya.
