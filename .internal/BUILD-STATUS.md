# Status pembangunan

## Checkpoint penyempurnaan pedagogis · 6 Desember 2026

Lampiran diterapkan sebagai tahap pendalaman. [Matriks](CAKUPAN.md#matriks-penyempurnaan-pedagogis-dan-engineering) memetakan 25 bagian dan [checkpoint](NEXT-ACTION.md) menunjukkan sesi berikutnya. Status lama mencatat cakupan dan bukti teknis terdahulu.

| Ruang lingkup | Bukti pada tahap ini |
| --- | --- |
| 03.03 · patokan | Empat eksekusi dari potongan tutorial cocok dengan keluaran yang ditulis. Tiga gejala diagnosis Node.js cocok. Tes mandiri gagal saat file tidak ada dan saat data akhir meleset, kemudian lulus pada kontrol di salinan sementara. |
| 01 · orientasi, program, Markdown, proyek | Akar terminal dan versi Node diperiksa. Empat hasil program kecil serta `SyntaxError` dan `MODULE_NOT_FOUND` diperiksa. Parser CommonMark memeriksa heading, daftar, tautan, blok kode dan dua gejala diagnosis. Pengamatan langsung di Explorer, Activity Monitor dan preview tetap mengikuti langkah manual. |
| 02.01 · path | Berkas contoh dapat dicapai dari dua folder. Kontrol menunjukkan kegagalan pada folder kerja salah dan pada argumen tanpa kutip. Pengutipan path berspasi menghasilkan keluaran yang benar. |
| Pekerjaan pelajar | Sembilan berkas yang ada pada awal sesi cocok secara byte setelah pengerjaan, termasuk perubahan pelajar pada contoh proses. Tidak ada solusi mandiri baru yang disimpan di jalur pelajar. |

`npm test` lulus dengan 63 contoh berjalan, 2.514 tautan lokal diperiksa, 78 lab diperiksa strukturnya, dan regresi Proyek F lulus. Pemeriksaan kelengkapan melaporkan Modul 22, 27, dan 28 sebagai `IN_PROGRESS`.

Kesiapan pedagogis tahap ini dinilai pada pelajaran yang diperbarui melalui teori, tutorial, latihan, dan diagnosis. Penguasaan memerlukan bukti pelajar. Pendalaman SDLC, prinsip, pattern, dan cakupan lain masih mengikuti urutan dan kriteria di matriks.

## Pemeriksaan ulang lampiran dan lanjutan Modul 02

SHA-256 salinan lampiran cocok dengan salinan pada checkpoint sebelumnya. Pendalaman diteruskan pada sesi 02.02 dan 02.03. Tes 02.02 membedakan file absen, PID `undefined`, keluaran berlebih, dan kontrol benar. Dua eksekusi di salinan uji menghasilkan PID dan dua ukuran memori positif. Pada zsh, tiga perlakuan terhadap aksen serta newline di 02.03 menghasilkan 3, 4, dan 4 byte sesuai prediksi. Ukuran batas dan bilangan biner juga diperiksa. Sepuluh berkas kerja pengguna dan jurnal tetap identik. Activity Monitor dan hasil karya pelajar masih memerlukan pengamatan langsung.

`npm test` kembali lulus dengan 63 contoh, 2.520 tautan lokal, struktur 78 lab beralat khusus, dan regresi Proyek F. Pemeriksaan kelengkapan masih melaporkan Modul 22, 27, dan 28 sebagai `IN_PROGRESS`.

## Pendalaman bertahap dan verifikasi lokal · 6 Desember 2026

| Lingkup | Bukti |
| --- | --- |
| Proyek Modul 02, 12 sesi JavaScript dasar dan 3 sesi logika | Pemeriksa membaca berkas kerja pelajar. Pada 15 sesi, kontrol pada salinan sementara membedakan berkas absen, hasil salah, dan hasil benar. Papan diuji dari dua folder kerja. Kontrol menangkap PID palsu dan newline tersembunyi. |
| Logika, JavaScript lanjutan, HTML/CSS | Materi dan proyek memiliki eksperimen baru, prasyarat, kasus batas dan variasi. Tujuh pemeriksaan contoh HTML/CSS lulus. Chromium headless 159 memeriksa judul, peran tabel, navigasi, label, validasi jumlah dan GET serta cascade, Grid, breakpoint, fokus dan reduced motion. |
| Big O dan performa | Benchmark ukuran 1.000, 10.000, 80.000 membandingkan pencarian linear dan biner. Pada 80.000 elemen dan target tidak ada, hitungannya 80.000 dan 17. Dua tes baseline performa lulus. |
| SDLC, prinsip, kualitas dan arsitektur | Studi SDLC memakai kasus reservasi dan melacak syarat sampai penghentian. Tes menerima jumlah tepat kapasitas. Mutasi operator gagal, lalu pemulihan lulus. Regresi Proyek F, empat tes port, kontrak dan proyeksi, serta enam tes batas waktu, retry dan circuit breaker lulus. Contoh dan risiko lanjutan dicatat pada matriks. |
| PostgreSQL 18.3 native | Skema, query, transaksi, retensi, fixture pertumbuhan 50.000 baris dan dump/restore lulus di klaster terisolasi. EXPLAIN ANALYZE beralih dari scan sekuensial ke bitmap index/heap, dengan lima kecocokan. Restore mempertahankan 3 ruang, 3 pemesanan, dan 13 kendala skema. Fixture pertumbuhan juga lulus pada PGlite. |
| Frontend 12 dan capstone 28 | Dua tes E2E frontend lulus. Pada capstone, tiga tes HTTP, transaksi PostgreSQL dengan pool maksimal tiga koneksi, dan DOM simulasi lulus. Hasil permintaan serentak mencakup 201 dan 409 dengan satu catatan ledger, lalu replay 200. E2E operator Chromium lulus dengan repository fixture sebagai pemeriksaan terpisah. |
| DevOps 22 | Docker Engine 29.8.1 dan Compose 5.5.1 lulus build, health, smoke, user non-root, perubahan rilis konfigurasi dan pemulihan. Klaster sementara kind 0.31.0 / Kubernetes 1.35.0 lulus rollout 2 replika, kegagalan `ErrImageNeverPull`, dan rollback 2 replika dengan probe `ready` dan `live`. Workflow GitHub terkelola masih tertunda. |
| Mobil 27 | Simulator iOS 26.1 dapat boot setelah pemeriksaan izin. Pada percobaan pertama pengunduhan Expo Go belum selesai dalam jendela uji, sehingga tombol, pembaca layar dan teks besar belum diperiksa. |
| Pekerjaan pelajar | Kontrol disimpan di salinan sementara. Sepuluh berkas karya awal, termasuk jurnal, identik secara byte berdasarkan SHA-256. |

## Lanjutan pendalaman Modul 05–15 · 6 Desember 2026

- Modul 05 memiliki eksperimen tambahan dari evaluasi modul dan JSON hingga generator, Fetch, waktu dan retensi. Keempat belas suite membedakan starter dan kontrol kerja di salinan sementara. Tes UTC lulus dengan zona UTC serta Asia/Jakarta.
- Modul 06 menambah perbandingan jumlah operasi, asumsi, dan kasus penyangkal pada struktur data dan algoritma. Empat tes contoh Git Modul 07 lulus untuk stage, konflik, remote lokal, tag dan review.
- Modul 10 lulus tiga tes fixture. Chromium memeriksa delegasi via keyboard dan klik, serta status memuat, hasil berisi, hasil kosong, tipe salah, JSON null dan status 404.
- Modul 11 lulus typecheck dan tiga tes perilaku tambahan. Kontrol terpisah menghasilkan 5 pada program bertipe sesuai, serta 23 di Node dan diagnostik compiler ketika angka diganti string.
- React lulus build Vite, empat tes Vitest, dan dua E2E Chromium. Next production lulus build, empat respons HTTP (awal, detail, 404, API), dan interaksi tombol setelah hidrasi. Modul 13 lulus 22 tes termasuk kontrak Node HTTP dan Express, batas dalam sesi, serta GraphQL, WebSocket, gRPC, JWT dan NestJS.
- Dua koneksi PostgreSQL native membuktikan lock timeout `55P03`, pelepasan lock dan rollback. Dua tes ORM SQL/Prisma/Drizzle dan satu suite full-stack untuk kontrak akses pemilik lulus pada PostgreSQL 18.3. Suite full-stack memakai pool maksimal satu koneksi.
- Tiga tes kontrak adapter di Modul 16.02 lulus. Satu suite menerima adapter daftar dan indeks, dan kontrol mendeteksi adapter yang keliru saat stok 0.
- Simulator iOS 26.1 selesai boot. Expo Go 58.0.7 terpasang dan membuka dialog tautan Metro. Pengendalian jendela simulator gagal pada sesi ini, sehingga tindakan tombol, pembaca layar dan teks besar masih terbuka.

## Checkpoint kelengkapan kurikulum · 4 Desember 2026

Jalur 01–21 tersedia berurutan dari pintu masuk. Salinan AGENTS pengguna identik dengan berkas repositori pada awal sesi. Spesifikasi utama, ID sesi lama, dan pekerjaan pelajar dipertahankan.

| Modul | Bukti yang tersedia |
| --- | --- |
| 05 | 12 keluaran potongan tutorial 05.04–05.14, tiga Mini Project, Final Project dan evaluasi. |
| 06 | 14 sesi dengan tutorial, dua Mini Project dan Final Project. Pada 80.000 item dan target absen, pencarian linear memeriksa 80.000 item dan biner 17. |
| 07 | Empat tes Git lulus pada repositori sementara. Rilis, konflik, review dan kolaborasi GitHub mempunyai tugas serta rubrik. |
| 08–09 | Tujuh pemeriksaan fixture HTML/CSS lulus. Struktur diperiksa dengan parser HTML dan CSS. Perilaku visual, keyboard, dan responsive browser mempunyai langkah pemeriksaan manual. |
| 10 | Tiga tes fixture Node lulus untuk event, storage dan respons. Pemeriksaan browser tetap mengikuti prosedur lokal. |
| 11 | Compiler TypeScript strict dan tiga tes tipe/runtime tambahan lulus. |
| 12 | Build React dan Next lulus, empat tes Vitest lulus, empat respons Next produksi diperiksa. Dua tes Playwright berhenti sebelum membuka halaman. Chromium ditolak pada bootstrap Mach port, dan Firefox headless berhenti dengan SIGABRT. |
| 13 | HTTP minimum teks/JSON/404 lulus. Sepuluh pemeriksaan baseline Node/Express dan 12 tes tambahan lulus untuk CRUD, sesi, operasi, protokol, JWT dan NestJS. |
| 14 | SQL, relasi, constraint, transaksi, rencana query, partisi, retensi dan dump logis diuji pada PostgreSQL WASM PGlite. Dua tes Prisma/Drizzle lulus lewat socket lokal. Cluster PostgreSQL native tertahan saat `initdb` memerlukan shared memory SysV. |
| 15 | Build React lulus. Tes HTTP–database lewat PGlite Socket mencakup 401, validasi, penulisan bersamaan, isolasi pemilik dan penghapusan. |
| 16–17 | Empat tes refactoring dan kompatibilitas lulus. Sepuluh tes unit dan HTTP lulus untuk kualitas. Uji GUI Playwright memiliki batas yang dicatat pada 12. |
| 18–19 | Empat tes arsitektur dan dua tes kontrol defensif lulus. Cakupan meliputi port/adaptor, retry, urutan pesan, izin reviewer yang ditugaskan dan field audit. |
| 20 | Lima tes lulus. Profil CPU dihasilkan dan terbaca. Pada satu percobaan, 48/48 permintaan berhasil di konkurensi 4, dan 30/48 berhasil serta 18 ditolak di konkurensi 16. |
| 21 | Tujuh tes lulus, termasuk tiga kasus kontrak starter Bash pada salinan uji terisolasi. Kontrak starter YAML Modul 22 juga diuji melalui salinan terisolasi. Lookup IPv4 localhost, verifikasi identitas TLS, dan status proxy 200/503/502 diuji. |
| 22 | Tes YAML dan health Node, `docker compose config`, `kubectl kustomize` dan actionlint 1.7.7 lulus. Terraform 1.12.2 menyelesaikan init, validate, plan, apply lokal dan plan tanpa perubahan. Tiga replika memberi 300 millicores, 384 MiB, dan 12 koneksi. Nol replika ditolak. Socket Docker Engine tidak tersedia dan peluncuran aplikasi gagal. Runner GitHub dan rollout klaster masih belum dijalankan. |
| 23 | Rust 1.90.0 terisolasi. Compiler, formatter dan Clippy lulus. Empat unit test, satu tes CLI, satu doctest dan dua tes Axum lulus. SQLx 0.8.6 lulus tes rollback lewat PGlite Socket. |
| 24 | Enam tes inti dan dua tes workspace lulus, termasuk gRPC loopback dan derive generik. ABI C dan WASM lulus. Pada fixture 20.000 item, estimasi Criterion sekitar 3,83 µs serial dan 111,89 µs untuk empat thread baru per panggilan. Pengukuran ini mencakup biaya membuat thread. |
| 25 | Enam tes RAG dan satu tes pgvector lulus. Dataset sintetis memberi 5/5 label dan 3/3 jawaban dengan bukti yang diharapkan. Adapter penyedia diperiksa menggunakan transport fixture. |
| 26 | Enam tes defensif lulus. Cakupan meliputi sumber pending, akses lintas tim, langkah approval, role yang dicabut, pemakaian ulang, kedaluwarsa, perubahan revisi, dan audit. |
| 27 | ADR, PHP 8.5.4, routing Illuminate 12.75.0, Python, Go 1.27.4, Vue SSR, Jest, Redis 7.4.12 dan MongoDB 8.0.17 teruji. Lab React Native mencakup entry point, konfigurasi dan lockfile. `npm ci` dan ekspor Metro Android lulus pada Expo 58.1.1 dan React Native 0.88.1. CoreSimulator menolak koneksi IPC dan akses log dalam sandbox. Runtime React Native pada perangkat belum diperiksa. |
| 28 | Dua tes HTTP dan database lulus menggunakan PGlite Socket dengan satu koneksi. Satu tes DOM simulasi membuktikan request ID dipertahankan setelah respons hilang. Dua request bersamaan menghasilkan 201 dan 409, stok 0, dan satu ledger. Pengulangan ID menghasilkan 200. WebKit berhenti saat peluncuran sebelum skenario operator dimulai. Verifikasi multi-koneksi PostgreSQL native masih tertunda. Server lokal merespons dan meminta autentikasi. `initdb` untuk klaster uji terisolasi gagal saat membuat segmen shared memory SysV. |
| 29–30 | Dua tes peta bukti dan estimasi lulus. Modul karier dan checkpoint lanjutan tersedia. Jurnal dan tutor lama cocok byte dengan snapshot awal. |

Semua folder 01–30 tersedia. Jalur utama dan Explorer berhenti di 21 sampai verifikasi 22 memenuhi syarat. Validator reguler mengecek contoh, jalur belajar, dan tautan. `npm run test:kelengkapan` menuntut semua modul wajib berstatus terverifikasi dan menampilkan modul yang masih tertinggal. Posisi kerja saat ini ada di [NEXT-ACTION.md](NEXT-ACTION.md).

Validator reguler memeriksa 141 sesi, menjalankan 63 contoh, memeriksa struktur 78 lab beralat khusus, dan menjalankan regresi Proyek F. Audit snapshot sebelum penambahan sesi 27.06–27.09 mengonfirmasi 53 ID sesi semula dan 58 file latihan, starter dan jurnal yang cocok byte dengan snapshot.

Sesi 27.06–27.09 sudah teruji. Go 1.27.4 menjalankan tes agregasi stok dan demo dengan keluaran `A = 5, B = 1`. Laravel PHP 12.75.0 dengan PHP 8.5.4 dan SQLite lulus tes migrasi serta kontrak HTTP `201`, `200`, `404`, dan `422`. Server loopback Laravel juga menyimpan dan membaca kembali data. Goravel 1.18.1 lulus tes respons JSON `200` dan `404`, percobaan lewat loopback, dan penghentian dengan `SIGINT`. Rustavel pada revisi tetap lulus tiga tes routing dengan Rust 1.94.0 dan `Cargo.lock`.

Potongan kode dari empat tutorial praktik 27.06–27.09 dijalankan pada salinan terpisah. Go diuji dari keluaran pertama hingga tes agregasi gagal saat penjumlahan diganti penugasan. PHP diuji dari fungsi terminal hingga rute Laravel, aturan panjang nama dan jumlah baris SQLite. Skrip tes Laravel menghasilkan status keluar 1 saat pemeriksaan gagal. Tes Goravel dan Rustavel mencakup rute yang belum didaftarkan, respons sukses, nilai JSON salah pada Goravel dan awalan path ganda pada Rustavel.

Bab teori PHP, Go, Laravel PHP, Goravel, dan Rustavel menjelaskan tujuan, perubahan data, model eksekusi, dan ekosistem sebelum praktikum. [Bab edisi resmi Laravel](../27-spesialisasi-tambahan/LARAVEL-RESMI.md) merujuk rilis beta Laravel Go dan Laravel Rust serta dokumentasi siklus request dan routing. Contoh dua edisi beta diperiksa terhadap dokumentasi. Bukti uji runtime pada baris di atas mencakup Go dasar, Laravel PHP, Goravel, dan Rustavel.

## Checkpoint refaktor pedagogis · 3 Desember 2026

| Urutan | Status kesiapan | Hasil |
| --- | --- | --- |
| 01 | VERIFIED | [Orientasi](../01-orientasi/00-panduan.md), program pertama, Markdown, Mini Project dan Final Project. |
| 02 | VERIFIED | [Komputer dan terminal](../02-komputer-dan-terminal/00-panduan.md), path, proses, memori, byte, dan proyek paket uji. |
| 03 | VERIFIED | [JavaScript dasar](../03-javascript-dasar/00-panduan.md), 13 tutorial dari berkas kosong, empat Mini Project, pengujian sederhana, dan rekap pesanan sebagai Final Project. |
| 04 | VERIFIED | [Problem solving](../04-logika-dan-problem-solving/00-panduan.md), pseudocode, flowchart, jejak, invarian, contoh penyangkal dan proyek. |
| 05 | IN_PROGRESS | Pengantar format modul, npm, JSON, error dan Mini Project data pada 05.01–05.03. Lanjutkan 05.04–05.14, proyek lain, evaluasi dan panduan modul. |
| Setelah 05 | Lihat matriks | Draf tersedia pada 06, 10, 11, 13, 16, 21 dan 22. Prasyarat, modul yang belum tersedia, dan proyek terencana tercatat pada [matriks cakupan](CAKUPAN.md). |

Workspace membuka jalur 01–04 melalui satu pintu masuk dan menyembunyikan draf berikutnya dari Explorer. ID modul dan sesi dipertahankan. Markdown menjadi navigasi, Node menjadi runtime latihan, dan pengecekan hasil diajarkan sebelum runner tes. Jurnal tetap menjadi sumber posisi dan bukti pelajar.

### Bukti validasi

- Node.js 24.11.1 dan npm 11.6.2. `npm test` lulus. Validator memeriksa 49 contoh terdaftar, 1.285 tautan Markdown lokal, manifest, urutan kegiatan 01–04, visibilitas workspace, sintaks skrip, dan tes regresi Proyek F. Empat lab beralat khusus diperiksa strukturnya.
- Modul 01. Delapan kasus tampilan, termasuk dua urutan, string kosong, dan data proyek, serta satu contoh `SyntaxError` diuji di berkas sementara.
- Modul 02. Dua folder kerja, salah nama, jalur berspasi, dua eksekusi PID/RSS/heap, siklus proses, dan sembilan kasus UTF-8 diperiksa. Panduan GUI VS Code dan pengamatan Activity Monitor tetap dinilai dengan prosedur pelajar.
- Modul 03–04. Enam belas berkas debugging menghasilkan gejala yang diperkirakan. Tutorial tes sederhana 03 menghasilkan urutan lulus, gagal, lulus pada perubahan yang dibalikkan. Contoh serta berkas debugging yang sudah ada dipindahkan secara selektif. Ketiga puluh dua berkas cocok secara byte pada jalur barunya.
- Modul 05. Tutorial satu berkas, ESM, CommonJS dan `type` diuji dari potongan kode materi. npm memasang paket lokal secara offline dan menghasilkan `package-lock.json` serta paket dalam `node_modules`. Runner uji membedakan cabang lulus dan gagal. Pembaca JSON bekerja dari dua folder. Enam kasus validasi stok dan gejala `SyntaxError` serta `ENOENT` diperiksa.
- Pengecekan tambahan. TypeScript `typecheck` dan pembacaan contoh YAML lulus. Runner baseline HTTP/Express mencapai pemanggilan server, lalu sandbox menolak listen pada `127.0.0.1` dengan `EPERM`. Pemeriksaan browser dan pengujian interaktif GUI belum dijalankan pada refaktor ini.
- SHA-256 dan letak 329 berkas awal diperiksa. Selain perubahan materi, dokumentasi, workspace, dan validator, berkas awal tetap sama. Jurnal, starter, dan pekerjaan pelajar cocok dengan snapshot awal. Staging Git kosong. Keempat naskah S1–S4 identik. Seluruh 53 ID sesi, kontrak starter dan tes, serta 26 kelompok kompetensi matriks dipertahankan. [Pemetaan migrasi](MIGRASI.md) mencatat perubahan path.
- Pola penulisan dipelajari dari branch `main` salinan lokal referensi pada `2bfad23`. [Referensi gaya](research/REFERENSI.md#referensi-gaya-pengajaran) mencatat bagian yang dipakai dan batas akses.

Lanjutkan [05.04 — Scope dan closure](NEXT-ACTION.md). Status pembangunan ini terpisah dari tingkat penguasaan yang dibuktikan pelajar.

## Riwayat pembangunan sebelum refaktor

Checkpoint bahasa dan framework diperbarui pada 2026-12-03. Repositori awal berisi README singkat, lisensi, dan .gitignore.

| Fase | Status | Bukti |
| --- | --- | --- |
| 1 · Fondasi dan navigasi | Tersedia | Pintu masuk, workspace, aturan bahasa, peta, matriks, jurnal, tutor, template dan validasi. |
| 2 · Pengalaman pemula | Tersedia | 01.01–04.02, proyek kalkulator P01, checkpoint dasar. Contoh, starter, debugging dan tes diuji pada Node.js 24.11.1. |
| 3 · Computer science dan engineering | Sedang dibuat | 06.01–21.01 mencakup pencarian, Big O, modul, sintaks, JSON, error, closure, Promise, microtask, transformasi array, dan Bash. Proyek A dan F tersedia. Struktur data lain, Git, jaringan, Linux lanjutan dan topik JavaScript tersisa mengikuti backlog. |
| 4–10 · Jalur profesi | Sebagian | Lab formulir HTML/CSS/DOM, TypeScript, HTTP dan Express, serta YAML telah diuji sesuai prasyarat. B–E dan capstone tersedia sebagai spesifikasi. Lab SQL, Rust, dan framework lain masih dipetakan. |

[Peta kurikulum](PETA-KURIKULUM.md) · [Matriks cakupan](CAKUPAN.md) · [Riset primer](research/REFERENSI.md).

### Keputusan

- Gunakan Node.js bawaan (24.2.0 atau lebih baru), .mjs dan node:test supaya pelajar bisa bekerja segera. File tes latihan berada di samping starter dan dapat dijalankan per sesi. Pengecekan repositori menjalankan contoh, sedangkan tes latihan memeriksa jawaban pelajar.
- Gunakan Markdown sebagai dashboard dengan satu tautan yang diperbarui pelajar berdasarkan jurnal. Ini menghindari server dan sinkronisasi state sebelum ada kebutuhan. Progres diukur dari bukti yang ditinjau, bukan perubahan status otomatis setelah membuka berkas.
- Gunakan metadata sesi untuk memeriksa prasyarat, berkas, rujukan lokal, perintah tes, dan output. Catat verifikasi URL eksternal secara terpisah dalam riset primer.
- Gunakan checklist keputusan desain dan pendekatan defensif. Alat berbiaya atau toolchain khusus baru diperlukan sesudah prasyarat materi terpenuhi.

### Validasi fondasi sebelumnya

- Lingkungan yang diperiksa mencakup macOS 15.7, VS Code terpasang 1.149.0, Node.js 24.11.1, npm 11.6.2, dan Git 2.54.0. Konfigurasi workspace dan peluncur debug diperiksa sebagai JSON. Tampilan GUI dan pengoperasian breakpoint di VS Code belum diuji secara interaktif.
- `npm test` menjalankan 19 contoh dengan pembandingan output, memvalidasi metadata sesi dan tautan Markdown lokal, memeriksa sintaks contoh serta starter, dan menjalankan baseline regresi Proyek F. 03.01 memiliki latihan sintaks yang sengaja rusak.
- Perintah `node --test --test-reporter=tap` diverifikasi untuk 19 latihan dan proyek P01 di salinan sementara dengan starter asli dan implementasi kontrol. Starter menghasilkan kegagalan yang diharapkan; seluruh 54 kasus lulus dengan kontrol. Tidak ada jawaban kontrol di pohon repositori.
- Menjalankan 17 berkas debugging dengan Node menghasilkan gejala awal sesuai materi, termasuk error yang disengaja.
- `node 06-struktur-data-dan-big-o/03-big-o/ukur.mjs` dan `node --cpu-prof` pada skrip itu berhasil. Untuk data terurut 80.000 elemen dengan target absen, pencarian linear memeriksa 80.000 elemen dan biner 17. Waktu dan heap berbeda antar-eksekusi. Profil memuat frame pencarian linear.
- Docker CLI tersedia. Daemon lokal tidak dapat diakses dari sesi ini. rustup, rustc, Cargo, psql, pg_dump, pg_restore, dan Terraform tidak ditemukan pada PATH. Jadwalkan pemeriksaan runtime tersebut saat mengerjakan fase yang memerlukannya. Dokumentasi yang belum dapat diakses dicatat pada [referensi primer](research/REFERENSI.md).


### Validasi penambahan bahasa dan framework

- `npm test` menjalankan 27 contoh, memeriksa metadata, tautan, sintaks JavaScript/Bash, dan baseline regresi F. TypeScript diperiksa dengan compiler lab karena `node --check` pada lingkungan ini tidak memeriksa sintaks .mts dengan type stripping.
- Delapan starter baru 03.12–21.01 dan Proyek A diuji di salinan sementara. Starter gagal saat belum dikerjakan. Implementasi kontrol meluluskan 22 kasus. Semua delapan gejala debug sesi baru cocok dengan materi.
- Chrome 158.0.8127.89 headless melalui server loopback memeriksa contoh HTML/CSS/DOM, starter yang gagal, dan kontrol yang lulus. Uji mencakup asosiasi label, konfigurasi input, gaya grid, status hidup dan lima variasi submit. Penggunaan keyboard di GUI tetap merupakan langkah praktikum manual.
- Instalasi bersih dari lockfile memakai Express 5.3.0 dan TypeScript 7.0.2. Sepuluh entri tes, termasuk dua induk dan delapan subtes respons HTTP, lulus pada baseline Node dan Express. Starter Express gagal dan kontrolnya lulus.
- TypeScript lulus pemeriksaan ketat pada contoh dan starter. Tes perilaku starter gagal dan kontrolnya lulus. File diagnosis menghasilkan TS2322, sedangkan pelaksanaan file yang sama pada Node 24.11.1 menampilkan 31.
- PyYAML 6.0.3 membaca contoh dan tes menerima konfigurasi kontrol serta menolak starter. Debug YAML menghasilkan ScannerError pada baris 4. Aktivitas Markdown dinilai secara manual lewat preview, struktur, dan tautan.
- Referensi primer bertambah sesuai teknologi. Roadmap.sh hanya dipakai pada bagian cakupan yang dapat dibaca. [Matriks penguasaan bahasa](CAKUPAN.md#penguasaan-bahasa-dan-teknologi) mencatat bukti awal serta bagian yang masih harus dibuat. Instalasi npm dibatasi pada dua folder lab. Jawaban kontrol diverifikasi di salinan sementara.

### Titik lanjut pembangunan

1. Selesaikan fase 3. Tambahkan rekursi, sorting, stack/queue, linked list, tree/heap, graph dan traversal secara bertahap di M05. Hubungkan tiap materi dengan contoh, latihan, uji dan analisis biaya. Setelah closure dan callback, lanjutkan prototype/class, iterator/generator, Date, fetch dan alur pengukuran memori.
2. Buat sesi Git lokal setelah batas modul dan refactoring. Lab pertama harus memakai repositori sementara, menguji working tree, staging, commit dan diff, lalu menyusul konflik dan review.
3. Bangun latihan Linux dan jaringan lokal sebelum server. Uji algoritma, Git dan CLI A dengan fixture sintetis. Perbarui manifest dan tautan langkah berikutnya hanya saat sesi siap dijalankan.
4. Perluas lab formulir menjadi layout responsif dan pipeline React setelah DOM/TypeScript. Lanjutkan kontrak HTTP dari Express status ke middleware validasi dan API. Operasikan PostgreSQL lokal untuk SQL/migrasi dan restore sebelum Prisma/Drizzle. Periksa toolchain Rust sebelum ownership, Tokio, Axum, SQLx dan Serde. Lanjutkan E dan D sesuai prasyarat performa serta operasi.

Baca status dan perubahan pelajar sebelum menulis sesi baru. Jalankan validasi terfokus dan catat bukti aktual.
