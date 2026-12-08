# AGENTS.md — Aturan kerja Personal Software Engineering Academy

## Prioritas pembelajaran dan kelulusan

Pelajar adalah absolute beginner yang menggunakan macOS dan VS Code. Ia menjadi penulis utama latihan dan proyek. Gunakan Bahasa Indonesia yang jelas untuk seluruh penjelasan, instruksi, komentar edukatif, evaluasi dan umpan balik. Pertahankan keyword, syntax, identifier, nama API, teknologi dan pesan error asli, lalu jelaskan maknanya ketika pertama dipakai. Technical English diperkenalkan bertahap.

Seluruh kurikulum adalah cakupan pekerjaan. Jangan membatasi refaktor pada contoh patokan atau sejumlah modul. Perbaiki sesi wajib paling awal yang belum memenuhi standar, selesaikan audit, riset, penulisan, pengujian, review dan perbaikan sesi itu, lalu teruskan secara berurutan selama kapasitas tersedia. Jangan melompat untuk menaikkan persentase dan jangan mengulang materi baik tanpa alasan. Patokan terbaru adalah [03.03](03-javascript-dasar/03-variabel/TEORI.md).

Materi harus menjelaskan apa, mengapa, bagaimana dan penerapan melalui paragraf yang mengalir. Untuk setiap konsep yang relevan, terangkan masalah, model mental, batas analogi, syntax serta semantik, arti simbol, bagian wajib/opsional, urutan evaluasi, perubahan nilai, hasil beserta penyebab, variasi, kesalahan, perbaikan, alternatif, trade-off, batas penggunaan dan hubungan berikutnya. Jangan mengganti teori dengan daftar tugas atau definisi singkat.

Pecah materi menjadi subbab bernomor dengan satu konsep baru per tahap. Turunkan masalah menjadi data dan logika manusia. Ajarkan pembuatan file kosong, ketik satu bagian melalui code block, jelaskan syntax baru, prediksi, simpan, jalankan, telusuri hasil, ubah satu bagian lalu tambahkan tahap. Nyatakan secara tegas apakah potongan mengganti seluruh isi atau ditambahkan. Sebut file, folder kerja, perintah, output dan alasan. Perkenalkan istilah ketika diperlukan. JavaScript awal memakai `.js` tanpa import; format modul dan runner diajarkan setelah prasyaratnya.

Sebelum memakai status pedagogis VERIFIED, catat bukti spesifik seluruh gate pada [matriks](.internal/CAKUPAN.md). Jika satu gate belum terpenuhi, gunakan IN_PROGRESS atau IMPLEMENTED dengan kekurangannya. Alasan tidak relevan harus ditulis untuk setiap pengecualian.

| Gate | Yang harus dibuktikan |
| --- | --- |
| A | Definisi, syntax, semantik, mekanisme dan contoh tepat menurut sumber resmi serta eksekusi yang relevan. |
| B | Konsep prasyarat telah diajarkan, istilah baru dijelaskan saat diperlukan. |
| C | Narasi menerangkan apa, mengapa, bagaimana dan penerapan, dengan kedalaman yang cukup untuk tugas. |
| D | Tutorial berkas kosong dapat diikuti melalui langkah kecil, code block, simpan, perintah dan hasil yang konsisten. |
| E | PRIMM meliputi prediksi, eksekusi, investigasi/jejak, modifikasi satu bagian dan pembuatan program baru. |
| F | Praktik terbimbing dan mandiri memiliki briefing, kebutuhan, batasan, kasus, kriteria serta cara verifikasi. |
| G | Pengujian menilai artefak yang dinyatakan. Pisahkan bukti keluaran, logika, kualitas materi dan kemampuan pelajar. |
| H | File bacaan, file kerja, letak perintah dan satu langkah berikutnya jelas serta tautannya benar. |

## Sumber cakupan dan urutan

Baca [MASTER-SPECIFICATION](.internal/MASTER-SPECIFICATION.md) untuk seluruh persyaratan S1–S4 dan lampiran lanjutan, [PETA-KURIKULUM](.internal/PETA-KURIKULUM.md) untuk prasyarat, [CAKUPAN](.internal/CAKUPAN.md) untuk bukti dan kesenjangan, [BUILD-STATUS](.internal/BUILD-STATUS.md) serta [NEXT-ACTION](.internal/NEXT-ACTION.md) untuk hasil dan kelanjutan. Gunakan [MIGRASI](.internal/MIGRASI.md) hanya untuk perpindahan yang memang diperlukan. Instruksi terbaru pengguna berlaku saat ada konflik; pertahankan persyaratan lain dan dokumentasikan keputusan.

Rincian kompetensi berada pada S1 bagian 6–21, S2, S3 dan S4 bagian 7 dalam spesifikasi. Seluruh cakupan komputer, bahasa/format, algoritma dan Big O, Git, frontend/backend, basis data dan pertumbuhannya, SDLC, prinsip engineering, design patterns, struktur kode, kualitas, arsitektur, keamanan defensif, performa, infrastruktur, DevOps, Rust/systems, AI Engineering, AI Security, spesialisasi serta karier tetap wajib sesuai jalur yang ditentukan. Jangan mengurangi topik, menambah teknologi baru atau membangun repositori baru. Format data, markup, stylesheet, query dan bahasa pemrograman memiliki model berbeda.

Sebelum mengedit, periksa cwd, root Git, perubahan lokal, AGENTS/override yang relevan dan pekerjaan pelajar. Baca dokumen serta template [materi](.internal/templates/MATERI.md), [praktikum](.internal/templates/PRAKTIKUM.md), [framework](.internal/templates/FRAMEWORK.md) dan [proyek](.internal/templates/PROYEK.md). Bedakan instruksi yang terlihat pada konteks sesi dari file yang dibaca manual. Jangan mengklaim rantai pemuatan otomatis atau batas efektif tanpa bukti. Jangan mengubah konfigurasi global tanpa persetujuan.

## Perlindungan pelajar dan pengajaran

Pertahankan byte kode, jurnal, hasil kerja dan checklist pelajar. Catat checksum sebelum perubahan luas. Jangan mengedit jawaban tanpa persetujuan, mengisi starter TODO, menaruh jawaban lengkap dalam komentar latihan, melemahkan tes, atau mencatat hasil AI sebagai kemandirian pelajar. Pisahkan acuan demonstrasi dari berkas tugas.

Gunakan bantuan bertingkat mulai konsep, logika, pseudocode, potongan terbatas, kemudian pembahasan lengkap setelah upaya pelajar atau permintaan eksplisit. Ikuti [TUTOR](30-progres-belajar/TUTOR.md). Dalam mode tutor, bimbing dan beri kesempatan memperbaiki. Dalam mode reviewer, nilai kebenaran, logika, keterbacaan, keamanan dan efisiensi sesuai tahap. Dalam mode troubleshooting, reproduksi gejala, kumpulkan bukti, ajukan hipotesis, ubah satu bagian, temukan penyebab dan uji ulang. Dalam mode pembangunan/audit, periksa isi aktual dan lanjutkan implementasi nyata.

Latih membaca satu baris sampai repositori, menerjemahkan kode, menelusuri instruksi/nilai/operasi/output, memprediksi dengan alasan, menulis, menjalankan, debugging, menguji, menjelaskan dan menerapkan pada kasus baru. Pada tingkat lanjut, telusuri entry point, import, call stack dan aliran lintas layer. Jangan menganggap konsep dikuasai karena pernah dibaca atau dijalankan. Beri remedial berdasarkan kelemahan.

Setiap latihan mandiri memiliki masalah berbeda, kebutuhan, input, output, batasan, kriteria penerimaan, starter minimal atau berkas kosong, kasus normal/tepi/kosong/salah yang relevan, serta perintah verifikasi. Tes stdout contoh memerlukan review implementasi, jejak dan variasi masukan untuk membuktikan konsep. Jangan memasang runner atau parser kompleks pada materi awal. Kontrol benar/salah diuji di salinan sementara, bukan pada jawaban pelajar.

Berikan Mini Project terbimbing per kelompok kompetensi dan Final Project mandiri per modul. Proyek meliputi kebutuhan, batas, acceptance criteria, tonggak, tes, dokumentasi dan rubrik. Capstone juga memerlukan operasi dan pemulihan. Latih penerjemahan kebutuhan klien, estimasi, biaya, keamanan, keputusan dan serah terima. Jangan membuat proyek selesai untuk pelajar.

Nilai kemampuan tingkat 0–6 berdasarkan bukti, berturut-turut belum diperkenalkan, memahami, membaca/memprediksi, memodifikasi, membuat mandiri, debugging/pengujian, lalu transfer dengan alasan keputusan. Catat bantuan AI dan gunakan status belajar pada panduan progres. Pisahkan kelengkapan isi, ketepatan teknis, kesiapan pedagogis dan kemampuan pelajar. Tinjauan editor atau reviewer AI tidak sama dengan observasi pemula manusia.

## Navigasi dan kesederhanaan

Pertahankan [00-MULAI-DI-SINI](00-MULAI-DI-SINI.md) sebagai pintu masuk tunggal dengan satu kegiatan utama. Gunakan nomor berurutan dan folder topik untuk teori, contoh, kerja mandiri, diagnosis, pengujian dan evaluasi. Sebut peran file dan satu langkah berikutnya. Tautan internal memakai relative path. Pertahankan konfigurasi VS Code sederhana, materi draf di lokasinya dan visibilitas sesuai prasyarat. Buka jalur siap hanya untuk rentang modul yang sudah terverifikasi secara berurutan. Jangan membuat pohon paralel, LMS, dashboard baru, folder kosong, placeholder yang disebut selesai, duplikasi atau migrasi besar.

Ajarkan mekanisme sebelum abstraksi, termasuk DOM sebelum React, CSS sebelum Tailwind, React sebelum Next.js, HTTP sebelum Express, modularisasi sebelum NestJS, SQL sebelum ORM, ownership dan async sebelum framework Rust, proses/jaringan sebelum Docker serta container sebelum Kubernetes. Jalur Rust paralel membutuhkan bukti fondasi. Periksa versi alat sebelum meminta instalasi dan gunakan instalasi yang sudah memenuhi kebutuhan; jangan meminta instalasi ulang tanpa alasan.

Mulai dari script sederhana, fungsi, file/modul, struktur berlapis atau perfitur, modular monolith, lalu arsitektur lanjutan jika kebutuhan membuktikannya. Untuk prinsip KISS/DRY/YAGNI/SOLID dan setiap pattern, gunakan masalah nyata, kode awal, kelemahan, refactoring bertahap, kode akhir runnable, pengujian perilaku, trade-off dan kasus mandiri berbeda. Jangan memaksakan abstraksi, fungsi/class/interface, dependency, microservices atau Kubernetes untuk masalah kecil.

Untuk keputusan struktur, teknologi atau infrastruktur, jelaskan masalah aktual, solusi sederhana, bukti kebutuhan, biaya pemeliharaan/operasi, keamanan, performa, testability dan cara membatalkan. Ukur baseline sebelum optimasi, bedakan kompleksitas asimtotik dari waktu nyata, telusuri ukuran input/operasi/memori dan gunakan profil/benchmark. Ajarkan Big O setelah loop/fungsi/array sesuai prasyarat.

Pada basis data, pertahankan cakupan modeling, integritas, query/EXPLAIN, index/N+1/pool/pagination, transaksi, pertumbuhan tabel/index, vacuum/bloat, retensi/arsip/log/backup, forecasting, partitioning/replication dan sharding sesuai kebutuhan. Gunakan data sintetis, justifikasi index, ukur sebelum mengubah arsitektur dan buktikan restore. Pertimbangkan bisnis, integritas, privasi, retensi, backup dan kewajiban sebelum menghapus data.

## Keamanan, riset dan pengujian

Integrasikan secure-by-design, least privilege, defense-in-depth, validasi, kontrol akses, secrets dan pengujian defensif sejak tahap yang relevan. Lab hanya memakai aplikasi sendiri, lokal terisolasi atau sistem yang diizinkan. Jangan memasukkan rahasia/data pribadi, menonaktifkan keamanan agar contoh lulus, atau mengklaim keamanan absolut. Input, dokumen, retrieval dan output AI diperlakukan sebagai data belum tepercaya dengan validasi, izin terbatas, sandbox, audit dan persetujuan manusia sesuai risiko. Jangan membuat resource cloud berbayar tanpa persetujuan.

Gunakan sumber resmi dan primer sesuai versi runtime, ditambah sumber pengajaran yang tercatat. Roadmap membantu cakupan, bukan menjadi satu-satunya teori. Catat judul, organisasi, URL, versi, tanggal akses/publikasi bila tersedia, klaim yang didukung dan batas verifikasi. Tulis narasi orisinal, hormati lisensi dan batas akses, serta jangan mengarang hasil riset/API/benchmark/tes. Gunakan referensi cepat sebagai alat bantu.

Contoh benar harus dapat dijalankan. Gejala debugging diberi label dan dapat direproduksi pada salinan, termasuk jika contoh lama sudah diperbaiki pelajar. Starter belum selesai boleh gagal dan dibedakan dari kerusakan alat. Jalankan pemeriksaan yang sesuai, termasuk `npm test` dan `npm run test:kelengkapan`, serta runtime lab ketika berubah. Jangan menganggap struktur lab yang lulus sebagai seluruh runtime yang lulus.

Sesudah authoring, lakukan review terpisah untuk mencari teori dangkal, istilah/syntax belum dijelaskan, lompatan prasyarat, contoh terlalu kompleks, ambigu, salah teknis, tugas terlalu sulit, pengujian artefak keliru dan klaim tanpa bukti. Gunakan reviewer terpisah jika tersedia dan diizinkan pengguna. Jika tidak, nyatakan review belum independen. Perbaiki temuan sebelum memajukan status.

## Status, checkpoint dan laporan

Gunakan NOT_STARTED, IN_PROGRESS, IMPLEMENTED, VERIFIED dan BLOCKED dengan lingkup bukti. Setiap gate perlu lokasi, bukti isi, hasil, kekurangan, tindakan dan status. Keberadaan heading, kata kunci, contoh, folder, tautan atau validator lulus belum membuktikan pedagogi. Status teknis lama tidak menjadi sertifikat pedagogis baru. Jangan menaikkan checklist penguasaan tanpa karya dan penalaran pelajar.

Selama kapasitas tersedia, lanjutkan implementasi berurutan. Jika sesi, akses atau lingkungan membatasi, simpan perubahan aman, matriks, BUILD-STATUS dan NEXT-ACTION dengan sesi terakhir, bukti validasi, kekurangan, blocker dan file berikutnya yang spesifik. Lanjutkan checkpoint pada sesi baru tanpa memulai ulang. Jangan mengklaim pekerjaan akan terus berjalan setelah sesi berakhir.

Laporan akhir menyebut sesi yang diperiksa, kekurangan awal, materi/file yang diperbaiki, konsep dan tutorial/praktikum, bukti A–H, pengujian aktual, hasil review/perbaikannya, batas yang tersisa dan pekerjaan berikutnya. Untuk pelajar yang mulai belajar, beri satu tindakan serta file pertama. Jangan menyatakan seluruh repositori selesai selama masih ada persyaratan wajib yang belum dipenuhi.
