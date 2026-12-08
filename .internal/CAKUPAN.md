# Matriks cakupan kurikulum

Gunakan [spesifikasi utama](MASTER-SPECIFICATION.md) untuk persyaratan dan [status pembangunan](BUILD-STATUS.md) untuk bukti eksekusi. Nomor folder menunjuk lokasi belajar. ID M00–M25 mengelompokkan kompetensi yang dapat muncul di lebih dari satu folder. Penguasaan pelajar dicatat di jurnal.

- `NOT_STARTED` berarti bidang atau modul masih dalam perencanaan.
- `IN_PROGRESS` berarti sebagian artefak tersedia.
- `IMPLEMENTED` berarti artefak tersedia dan masih punya pemeriksaan yang tertunda.
- `VERIFIED` berarti lingkup yang ditulis telah melalui pemeriksaan yang dirujuk.
- `BLOCKED` berarti ada hambatan spesifik yang mencegah kelanjutan verifikasi.

## Status modul menurut folder

| Nomor | Folder | Status | Sesi yang dapat dikerjakan atau pekerjaan yang tersisa |
| --- | --- | --- | --- |
| `01` | 01-orientasi | VERIFIED | [Panduan](../01-orientasi/00-panduan.md), workspace, program .js dari kosong, Markdown, Mini Project, Final Project dan evaluasi. Praktik GUI diperiksa pelajar. |
| `02` | 02-komputer-dan-terminal | VERIFIED | [Panduan](../02-komputer-dan-terminal/00-panduan.md), path, proses, I/O, memori, biner, UTF-8, Mini Project, Final Project dan evaluasi. Observasi Activity Monitor diperiksa pelajar. [Tes proyek](../02-komputer-dan-terminal/uji-papan.test.mjs) membaca program, PID, dan berkas label karya pelajar. |
| `03` | 03-javascript-dasar | VERIFIED | [Panduan](../03-javascript-dasar/00-panduan.md), 13 tutorial dari berkas kosong, empat Mini Project, pemeriksaan perilaku dan [Final Project](../03-javascript-dasar/15-final-project.md). Kontrak kalkulator dan ringkasan tetap sebagai latihan lintas modul. [Pemeriksa 12 sesi](../03-javascript-dasar/uji-latihan.mjs) dan tes 03.03 menilai berkas kerja masing-masing. |
| `04` | 04-logika-dan-problem-solving | VERIFIED | [Panduan](../04-logika-dan-problem-solving/00-panduan.md), pseudocode, diagram, trace, invarian, kasus penyangkal, Mini Project dan [Final Project](../04-logika-dan-problem-solving/05-final-project.md). Checkpoint lintas modul tersedia sebagai latihan tambahan. |
| `05` | 05-javascript-lanjutan | VERIFIED | [Panduan](../05-javascript-lanjutan/00-panduan.md), 14 sesi, tiga Mini Project, [Final Project](../05-javascript-lanjutan/16-final-project.md), dan evaluasi. Cakupan meliputi modul, tes, JSON, error, closure, async, koleksi, format, dan retensi. |
| `06` | 06-struktur-data-dan-big-o | VERIFIED | [Panduan](../06-struktur-data-dan-big-o/00-panduan.md), 14 sesi, dua Mini Project, benchmark, [Final Project](../06-struktur-data-dan-big-o/15-final-project.md), dan evaluasi. Integrasi Bash tersedia di Modul 21. |
| `07` | 07-git-dan-github | VERIFIED | [Panduan](../07-git-dan-github/00-panduan.md), empat lab Git, snapshot, konflik, bare remote, kontribusi dan tag. Praktik GitHub mengikuti antarmuka dengan repositori latihan pengguna. |
| `08` | 08-html | VERIFIED | [Panduan](../08-html/00-panduan.md), tiga lab dokumen, tautan, tabel, formulir, metadata dan semantik. Tiga tes fixture dan pemeriksaan Chromium untuk judul, navigasi, header tabel, label, batas bilangan, serta GET lulus. Pembaca layar dan karya pelajar memakai rubrik. |
| `09` | 09-css | VERIFIED | [Panduan](../09-css/00-panduan.md), empat lab cascade, layout, tipografi, media query, fokus dan gerak. Empat tes fixture dan pemeriksaan Chromium untuk cascade, box sizing, Grid, ambang 704 px, fokus, serta reduced motion lulus. |
| `10` | 10-javascript-browser | VERIFIED | [Panduan](../10-javascript-browser/00-panduan.md), event, form, DOM, storage, Fetch, rendering dan proyek. Tiga fixture Node lulus. Chromium memeriksa delegasi dan [contoh Fetch](../10-javascript-browser/04-api-dan-rendering/contoh.html) dengan status, data salah dan kosong. |
| `11` | 11-typescript | VERIFIED | [Panduan](../11-typescript/00-panduan.md), tipe struktural, union, penyempitan, generics, utility, declaration dan konfigurasi. Compiler strict dan tiga tes perilaku tambahan lulus. |
| `12` | 12-frontend-engineering | VERIFIED | [Panduan](../12-frontend-engineering/00-panduan.md), React, router, query, Zustand, Tailwind, Next.js, dan proyek. Build, Vitest, dua E2E React, empat kasus HTTP Next production, serta interaksi Client Component setelah hidrasi lulus. |
| `13` | 13-backend-engineering | VERIFIED | [Panduan](../13-backend-engineering/00-panduan.md), server HTTP, REST, izin, operasi dan protokol, NestJS serta proyek. Dua puluh dua tes baseline dan tambahan lulus pada loopback serta fixture. |
| `14` | 14-database-engineering | VERIFIED | [Panduan](../14-database-engineering/00-panduan.md), SQL, transaksi, EXPLAIN, retensi, backup/restore, Prisma, Drizzle dan proyek. Lab skema, relasi, transaksi, retensi, [pertumbuhan](../14-database-engineering/04-pertumbuhan-dan-pemulihan/DIAGNOSIS-PERTUMBUHAN.md), dump dan restore lulus pada PostgreSQL 18.3 native. SQL langsung, Prisma dan Drizzle lulus pada PostgreSQL 18.3. Dua koneksi membuktikan lock timeout serta pemulihan. |
| `15` | 15-fullstack-engineering | VERIFIED | [Panduan](../15-fullstack-engineering/00-panduan.md), React, Express, sesi, PostgreSQL, irisan vertikal, tes izin dan proyek. Build lulus. Kontrak izin, validasi dan integritas diuji lewat PostgreSQL 18.3 native dengan pool satu koneksi dan sebelumnya lewat PGlite Socket. |
| `16` | 16-software-engineering | VERIFIED | [Panduan](../16-software-engineering/00-panduan.md), SDLC, kebutuhan, refactoring, kompatibilitas, review dan proyek. [Jalur SDLC](../16-software-engineering/01-kebutuhan/SDLC.md), [prinsip](../16-software-engineering/02-refactoring/PRINSIP.md) dan [struktur kode](../16-software-engineering/02-refactoring/STRUKTUR-KODE.md) melengkapi kontrak, review dan Proyek F. Tes batas dan regresi lulus. |
| `17` | 17-testing-dan-quality | VERIFIED | [Panduan](../17-testing-dan-quality/00-panduan.md), unit, integrasi, kontrak, komponen, regresi, E2E dan kualitas nonfungsional. Sepuluh tes unit dan HTTP sebelumnya lulus. [Atribut kualitas](../17-testing-dan-quality/03-kualitas-lintas-layer/ATRIBUT-KUALITAS.md) memetakan risiko dan penerimaan. Dua E2E Chromium Modul 12 lulus. |
| `18` | 18-software-architecture | VERIFIED | [Panduan](../18-software-architecture/00-panduan.md), port dan adapter, konsistensi, struktur dan system design. [Pattern](../18-software-architecture/03-keputusan-desain/PATTERN.md) dan [pilihan desain](../18-software-architecture/03-keputusan-desain/PILIHAN-DESAIN.md) melengkapi arsitektur. Empat tes port dan proyeksi serta enam tes keandalan lulus. |
| `19` | 19-cybersecurity | VERIFIED | [Panduan](../19-cybersecurity/00-panduan.md), model ancaman, izin berdasarkan sumber daya dan penugasan, kebijakan audit, serta respons insiden. |
| `20` | 20-performance-dan-scalability | VERIFIED | [Panduan](../20-performance-dan-scalability/00-panduan.md), pengukuran, profil, beban lokal, kapasitas dan Proyek E. Lima tes dan dua kondisi beban dijalankan. |
| `21` | 21-infrastruktur-dan-networking | VERIFIED | [Panduan](../21-infrastruktur-dan-networking/00-panduan.md), Bash, proses, izin, DNS, TCP, TLS, reverse proxy dan proyek. Tujuh tes lulus termasuk kontrak starter melalui salinan uji terisolasi. |
| `22` | 22-devops-dan-cloud | IN_PROGRESS | [Draf panduan](../22-devops-dan-cloud/00-panduan.md), Proyek D, Compose, CI, Terraform dan Kubernetes. Validasi Terraform dan workflow lokal lulus. Compose build, smoke, health, perubahan versi dan pemulihan konfigurasi lulus pada Docker 29.8.1. Rollout, kegagalan image, dan rollback lulus pada Kubernetes 1.35.0 lokal. Runner GitHub terkelola masih tertunda. |
| `23` | 23-rust-engineering | VERIFIED | [Panduan](../23-rust-engineering/00-panduan.md), Cargo, ownership, parser, traits, CLI, Tokio/Axum, Serde dan SQLx. Delapan tes parser/CLI/HTTP, satu tes rollback SQLx lewat PGlite Socket, fmt dan Clippy lulus. Menunggu prasyarat jalur. |
| `24` | 24-systems-programming | VERIFIED | [Panduan](../24-systems-programming/00-panduan.md), memori, worker terbatas, TCP, FFI dan WebAssembly. Delapan tes Rust lulus untuk inti, derive dan gRPC. ABI C, WASM serta benchmark Criterion dijalankan. Menunggu prasyarat jalur. |
| `25` | 25-ai-engineering | VERIFIED | [Panduan](../25-ai-engineering/00-panduan.md), RAG sintetis, kontrak, alat baca, evaluasi dan adapter opsional. Enam tes RAG, satu tes pgvector, dan baseline 5/5 kelas serta 3/3 dukungan bukti pada fixture. Mode API live opsional tidak dipanggil. |
| `26` | 26-ai-security | VERIFIED | [Panduan](../26-ai-security/00-panduan.md), provenance, filter akses, approval terikat revisi, audit dan regresi defensif. Enam tes lulus. |
| `27` | 27-spesialisasi-tambahan | IN_PROGRESS | [Draf panduan](../27-spesialisasi-tambahan/00-panduan.md), ADR, PHP/Laravel, Python, Go, Vue, React Native, Jest, Redis dan MongoDB. Sesi 27.06–27.09 memperdalam Go dan Laravel PHP serta memperkenalkan Goravel dan Rustavel. [Teori edisi Laravel resmi](../27-spesialisasi-tambahan/LARAVEL-RESMI.md) membahas Laravel Go dan Laravel Rust beta. Tes lokal dan ekspor bundle Android lulus. Simulator iOS 26.1 berhasil boot serta memasang Expo Go. Uji tombol, pembaca layar dan skala teks masih tertunda. |
| `28` | 28-proyek-profesional | VERIFIED | [Panduan](../28-proyek-profesional/00-panduan.md), starter inventaris, dan jalur pilihan. Tiga tes HTTP, transaksi serentak PostgreSQL 18.3, dan DOM simulasi lulus. Satu E2E operator Chromium lulus dengan repository fixture. Menunggu prasyarat jalur. |
| `29` | 29-persiapan-karier | VERIFIED | [Draf terverifikasi](../29-persiapan-karier/00-panduan.md), CV/LinkedIn, portofolio Inggris, estimasi, serah terima, coding, system design, interview dan take-home. Dua tes lulus; menunggu prasyarat jalur. |
| `30` | 30-progres-belajar | IMPLEMENTED | Jurnal, ambang bukti, checkpoint dasar dan panduan tutor. Penguasaan tetap berdasarkan kerja pelajar. |

## Bukti per sesi

Bukti per sesi mencatat artefak yang ada, termasuk sesi draf. Status modul di tabel sebelumnya menentukan apakah kumpulan sesi dan proyek siap untuk jalur utama. [Manifest](sesi.json) mencatat lokasi artefak yang diperiksa oleh validator. Status per bidang di bawah tetap mencatat pendalaman dan proyek yang belum siap.

| Sesi | Topik | Teori/syntax/logika | Contoh/mandiri/debug | Tes/evaluasi/rujukan | Verifikasi |
| --- | --- | --- | --- | --- | --- |
| [01.01](../01-orientasi/01-ruang-belajar/TEORI.md) | Kenali ruang belajarmu | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [02.01](../02-komputer-dan-terminal/01-file-dan-terminal/TEORI.md) | Temukan dan jalankan berkas | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [02.02](../02-komputer-dan-terminal/02-proses-dan-memori/TEORI.md) | Amati proses, thread, dan memori | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [02.03](../02-komputer-dan-terminal/03-bit-byte-dan-teks/TEORI.md) | Telusuri bilangan biner dan teks | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.01](../03-javascript-dasar/01-halo-dunia/TEORI.md) | Gabungkan dua instruksi tampilan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.02](../03-javascript-dasar/02-nilai-dan-tipe/TEORI.md) | Kenali teks, angka, dan kondisi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.03](../03-javascript-dasar/03-variabel/TEORI.md) | Simpan nilai dengan let dan const | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.04](../03-javascript-dasar/04-konversi-tipe/TEORI.md) | Ubah teks menjadi angka dengan sengaja | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.05](../03-javascript-dasar/05-operator/TEORI.md) | Hitung dan bandingkan nilai | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.06](../03-javascript-dasar/06-kondisi/TEORI.md) | Pilih cabang berdasarkan kondisi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.07](../03-javascript-dasar/07-perulangan-for/TEORI.md) | Ulangi pekerjaan dengan for | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.08](../03-javascript-dasar/08-perulangan-while/TEORI.md) | Hentikan loop pada kondisi yang tepat | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.09](../03-javascript-dasar/09-fungsi/TEORI.md) | Pisahkan hitungan ke dalam fungsi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.10](../03-javascript-dasar/10-array/TEORI.md) | Proses daftar dengan array | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.11](../03-javascript-dasar/11-object/TEORI.md) | Kelompokkan properti dalam object | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.12](../03-javascript-dasar/12-tata-bahasa/TEORI.md) | Baca tata bahasa dan makna ekspresi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [03.13](../03-javascript-dasar/13-pilihan-switch/TEORI.md) | Pilih aksi dari beberapa kode tetap | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [04.01](../04-logika-dan-problem-solving/01-alur-langkah/TEORI.md) | Ubah masalah menjadi urutan langkah | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [04.02](../04-logika-dan-problem-solving/02-algoritma-keranjang/TEORI.md) | Gabungkan algoritma, array, dan object | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [04.03](../04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/TEORI.md) | Uji asumsi dengan contoh penyangkal | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.01](../05-javascript-lanjutan/01-batas-modul/TEORI.md) | Pisahkan tanggung jawab saat dibutuhkan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.02](../05-javascript-lanjutan/02-json/TEORI.md) | Baca JSON sebagai data | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.03](../05-javascript-lanjutan/03-penanganan-error/TEORI.md) | Bedakan error parsing dan validasi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.04](../05-javascript-lanjutan/04-scope-dan-closure/TEORI.md) | Lacak scope dan state dalam closure | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.05](../05-javascript-lanjutan/05-promise-dan-await/TEORI.md) | Tunggu hasil dengan Promise dan await | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.06](../05-javascript-lanjutan/06-antrean-eksekusi/TEORI.md) | Lacak call stack, microtask, dan timer | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.07](../05-javascript-lanjutan/07-pilih-dan-petakan/TEORI.md) | Bandingkan loop dengan filter dan map | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.08](../05-javascript-lanjutan/08-salin-dan-uraikan-data/TEORI.md) | Uraikan properti dan buat salinan dangkal | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.09](../05-javascript-lanjutan/09-class-dan-prototipe/TEORI.md) | Lacak properti instance dan metode class | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.10](../05-javascript-lanjutan/10-iterator-dan-generator/TEORI.md) | Minta hasil bertahap dari generator | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.11](../05-javascript-lanjutan/11-tanggal-dan-presisi/TEORI.md) | Hitung waktu dengan satuan dan zona yang jelas | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.12](../05-javascript-lanjutan/12-fetch-dan-validasi/TEORI.md) | Periksa respons Fetch sebelum menggunakan data | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.13](../05-javascript-lanjutan/13-teks-dan-angka/TEORI.md) | Rapikan teks dan format angka di batas tampilan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [05.14](../05-javascript-lanjutan/14-retensi-dan-memori/TEORI.md) | Amati retensi data di JavaScript | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [06.01](../06-struktur-data-dan-big-o/01-pencarian/TEORI.md) | Bandingkan cara mencari data | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.02](../06-struktur-data-dan-big-o/02-map-dan-set/TEORI.md) | Pilih struktur data menurut operasinya | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.03](../06-struktur-data-dan-big-o/03-big-o/TEORI.md) | Jelaskan pertumbuhan waktu dan memori | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.04](../06-struktur-data-dan-big-o/04-rekursi/TEORI.md) | Telusuri rekursi dan kasus dasar | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.05](../06-struktur-data-dan-big-o/05-pengurutan/TEORI.md) | Telusuri pengurutan dengan penyisipan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.06](../06-struktur-data-dan-big-o/06-stack-dan-queue/TEORI.md) | Gunakan stack dan queue | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.07](../06-struktur-data-dan-big-o/07-linked-list/TEORI.md) | Ikuti referensi pada linked list | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.08](../06-struktur-data-dan-big-o/08-hash-table/TEORI.md) | Tangani tabrakan pada hash table | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.09](../06-struktur-data-dan-big-o/09-tree/TEORI.md) | Telusuri tree dan binary search tree | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.10](../06-struktur-data-dan-big-o/10-heap/TEORI.md) | Jaga prioritas dengan binary heap | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.11](../06-struktur-data-dan-big-o/11-graph/TEORI.md) | Telusuri graph dengan BFS dan DFS | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.12](../06-struktur-data-dan-big-o/12-pointer-dan-jendela/TEORI.md) | Batasi pekerjaan dengan two pointers dan sliding window | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.13](../06-struktur-data-dan-big-o/13-greedy/TEORI.md) | Buktikan pilihan greedy | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [06.14](../06-struktur-data-dan-big-o/14-dynamic-programming/TEORI.md) | Gunakan dynamic programming saat submasalah berulang | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [07.01](../07-git-dan-github/01-snapshot/TEORI.md) | Bedakan snapshot dan perubahan lokal | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [07.02](../07-git-dan-github/02-branch-dan-konflik/TEORI.md) | Selesaikan konflik cabang | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [07.03](../07-git-dan-github/03-remote-dan-rilis/TEORI.md) | Gunakan remote dan tag lokal | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [07.04](../07-git-dan-github/04-review/TEORI.md) | Siapkan review kontribusi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [08.01](../08-html/01-dokumen/TEORI.md) | Bangun dokumen HTML dengan struktur dan metadata | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [08.02](../08-html/02-navigasi-dan-data/TEORI.md) | Buat navigasi, gambar, dan tabel data | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [08.03](../08-html/03-formulir/TEORI.md) | Hubungkan label dan masukan pengguna | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [09.01](../09-css/01-cascade/TEORI.md) | Buktikan aturan CSS yang menang | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [09.02](../09-css/02-layout/TEORI.md) | Ubah ukuran dan posisi kotak | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [09.03](../09-css/03-responsif/TEORI.md) | Sesuaikan layout dengan ruang | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [09.04](../09-css/04-gerak-dan-fokus/TEORI.md) | Buat fokus dan gerak yang dapat dikendalikan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [10.01](../10-javascript-browser/01-formulir-stok/TEORI.md) | Susun formulir dengan HTML, CSS, dan DOM | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [10.02](../10-javascript-browser/02-event-dan-dom/TEORI.md) | Gunakan delegasi event pada daftar dinamis | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [10.03](../10-javascript-browser/03-penyimpanan/TEORI.md) | Pertahankan state dengan storage | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [10.04](../10-javascript-browser/04-api-dan-rendering/TEORI.md) | Lacak permintaan data dan perubahan tampilan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [11.01](../11-typescript/01-tipe-dan-validasi/TEORI.md) | Bedakan tipe TypeScript dan validasi saat program berjalan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [11.02](../11-typescript/02-kontrak-struktural/TEORI.md) | Bentuk kontrak object yang dapat dipersempit | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [11.03](../11-typescript/03-generic-dan-utility/TEORI.md) | Pertahankan tipe dengan generic | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [11.04](../11-typescript/04-modul-dan-deklarasi/TEORI.md) | Publikasikan kontrak modul lokal | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [12.01](../12-frontend-engineering/01-reaktivitas/TEORI.md) | Bangun komponen yang diperbarui oleh state | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [12.02](../12-frontend-engineering/02-data-dan-routing/TEORI.md) | Pisahkan state, rute, dan respons data | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [12.03](../12-frontend-engineering/03-kualitas-frontend/TEORI.md) | Uji tampilan dan batas optimasi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [12.04](../12-frontend-engineering/04-next/TEORI.md) | Pisahkan render server dan klien dengan Next.js | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [13.01](../13-backend-engineering/01-http-dan-express/TEORI.md) | Layani permintaan HTTP, lalu bandingkan Express | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [13.02](../13-backend-engineering/02-rest-dan-validasi/TEORI.md) | Bangun REST dengan batas masukan yang jelas | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [13.03](../13-backend-engineering/03-sesi-dan-izin/TEORI.md) | Pisahkan autentikasi dari izin | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [13.04](../13-backend-engineering/04-operasi-dan-kontrak/TEORI.md) | Buktikan cache, antrean, upload dan webhook | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [13.05](../13-backend-engineering/05-protokol-dan-nest/TEORI.md) | Bandingkan kontrak protokol dan NestJS | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [14.01](../14-database-engineering/01-sql-dan-integritas/TEORI.md) | Bentuk tabel dan uji integritas | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [14.02](../14-database-engineering/02-relasi-dan-query/TEORI.md) | Gabungkan tabel dan ringkas data | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [14.03](../14-database-engineering/03-transaksi-dan-indeks/TEORI.md) | Jaga perubahan dengan transaksi dan indeks | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [14.04](../14-database-engineering/04-pertumbuhan-dan-pemulihan/TEORI.md) | Ukur pertumbuhan dan uji pemulihan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [14.05](../14-database-engineering/05-orm/TEORI.md) | Bandingkan SQL dan ORM pada kontrak yang sama | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [15.01](../15-fullstack-engineering/01-irisan-vertikal/TEORI.md) | Telusuri satu pemesanan lintas layer | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [15.02](../15-fullstack-engineering/02-kontrak-dan-integrasi/TEORI.md) | Uji kontrak dan izin dari ujung ke ujung | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [16.01](../16-software-engineering/01-kebutuhan/TEORI.md) | Ubah kebutuhan menjadi bukti penerimaan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [16.02](../16-software-engineering/02-refactoring/TEORI.md) | Perbaiki struktur tanpa mengubah kontrak | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [16.03](../16-software-engineering/03-review/TEORI.md) | Tinjau perubahan dan kompatibilitas | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [17.01](../17-testing-dan-quality/01-unit-dan-kasus/TEORI.md) | Ciptakan unit test yang membedakan hasil | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [17.02](../17-testing-dan-quality/02-integrasi-dan-kontrak/TEORI.md) | Periksa kontrak antarlayer | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [17.03](../17-testing-dan-quality/03-kualitas-lintas-layer/TEORI.md) | Cek kualitas yang tidak cukup dari unit test | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [18.01](../18-software-architecture/01-batas-dan-adapter/TEORI.md) | Atur arah dependensi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [18.02](../18-software-architecture/02-data-dan-kegagalan/TEORI.md) | Tangani publikasi dan data terlambat | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [18.03](../18-software-architecture/03-keputusan-desain/TEORI.md) | Evaluasi pilihan arsitektur | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [19.01](../19-cybersecurity/01-model-ancaman/TEORI.md) | Peta aset dan batas kepercayaan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [19.02](../19-cybersecurity/02-kontrol-aplikasi/TEORI.md) | Uji kontrol akses dan perilaku gagal | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [19.03](../19-cybersecurity/03-operasi-defensif/TEORI.md) | Tangani sinyal dan risiko operasi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [20.01](../20-performance-dan-scalability/01-baseline-dan-profil/TEORI.md) | Baseline dan profil CPU | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [20.02](../20-performance-dan-scalability/02-beban-lokal/TEORI.md) | Beban HTTP yang terukur | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [20.03](../20-performance-dan-scalability/03-kapasitas-dan-observabilitas/TEORI.md) | Kapasitas, observabilitas, dan biaya | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [21.01](../21-infrastruktur-dan-networking/01-argumen-shell/TEORI.md) | Baca argumen Bash dan status keluar | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [21.02](../21-infrastruktur-dan-networking/02-proses-dan-izin/TEORI.md) | Proses, izin dan pipeline | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [21.03](../21-infrastruktur-dan-networking/03-jalur-koneksi/TEORI.md) | Telusuri DNS sampai HTTP | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [21.04](../21-infrastruktur-dan-networking/04-proxy-dan-pengelolaan/TEORI.md) | Proxy, health check, dan pengelolaan layanan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [22.01](../22-devops-dan-cloud/01-konfigurasi-yaml/TEORI.md) | Baca konfigurasi YAML sebagai data | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [22.02](../22-devops-dan-cloud/02-kontainer/TEORI.md) | Kemas layanan dengan Docker dan Compose | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [22.03](../22-devops-dan-cloud/03-ci-dan-rilis/TEORI.md) | Susun CI dan rilis | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [22.04](../22-devops-dan-cloud/04-cloud-dan-iac/TEORI.md) | Rencanakan cloud, IAM, dan Terraform | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [22.05](../22-devops-dan-cloud/05-orkestrasi-dan-pemulihan/TEORI.md) | Orkestrasi, observabilitas, dan pemulihan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [23.01](../23-rust-engineering/01-cargo-dan-sintaks/TEORI.md) | Cargo dan sintaks Rust | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [23.02](../23-rust-engineering/02-ownership/TEORI.md) | Ownership, borrow dan lifetime | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [23.03](../23-rust-engineering/03-model-dan-parser/TEORI.md) | Pemodelan, error dan parser | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [23.04](../23-rust-engineering/04-trait-dan-koleksi/TEORI.md) | Trait, generics dan koleksi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [23.05](../23-rust-engineering/05-async-dan-layanan/TEORI.md) | Future, layanan HTTP dan serialisasi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [24.01](../24-systems-programming/01-memori-dan-layout/TEORI.md) | Memori, layout dan pointer | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [24.02](../24-systems-programming/02-thread-dan-channel/TEORI.md) | Thread, channel dan sinkronisasi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [24.03](../24-systems-programming/03-framing-dan-socket/TEORI.md) | Framing dan socket lokal | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [24.04](../24-systems-programming/04-ffi-wasm-dan-profil/TEORI.md) | ABI, WebAssembly dan profiling | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [24.05](../24-systems-programming/05-workspace-dan-grpc/TEORI.md) | Cargo workspace, gRPC, macro dan benchmark | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [25.01](../25-ai-engineering/01-model-dan-kontrak/TEORI.md) | Model dan kontrak keluaran | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [25.02](../25-ai-engineering/02-retrieval/TEORI.md) | Retrieval, embedding dan RAG | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [25.03](../25-ai-engineering/03-tools-dan-reliabilitas/TEORI.md) | Tools, agen dan kegagalan terukur | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [25.04](../25-ai-engineering/04-evaluasi/TEORI.md) | Evaluasi, biaya dan observabilitas | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [26.01](../26-ai-security/01-model-ancaman-ai/TEORI.md) | Model ancaman alur AI | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [26.02](../26-ai-security/02-retrieval-dan-izin/TEORI.md) | Provenance, retrieval dan izin | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [26.03](../26-ai-security/03-tool-dan-review/TEORI.md) | Tool, sandbox dan review manusia | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [26.04](../26-ai-security/04-evaluasi-defensif/TEORI.md) | Evaluasi defensif, log dan insiden | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [27.01](../27-spesialisasi-tambahan/01-pilih-spesialisasi/TEORI.md) | Memilih pendekatan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [27.02](../27-spesialisasi-tambahan/02-php-dan-laravel/TEORI.md) | PHP, Composer dan Laravel | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [27.03](../27-spesialisasi-tambahan/03-python-dan-go/TEORI.md) | Python dan Go | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [27.04](../27-spesialisasi-tambahan/04-vue-native-dan-jest/TEORI.md) | Vue, React Native dan Jest | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED |
| [27.05](../27-spesialisasi-tambahan/05-redis-dan-mongodb/TEORI.md) | Redis dan MongoDB | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [27.06](../27-spesialisasi-tambahan/06-golang-dasar/TEORI.md) | Bahasa Go dari fungsi ke program terminal | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [27.07](../27-spesialisasi-tambahan/07-laravel-php/TEORI.md) | Laravel PHP dengan Eloquent dan SQLite | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [27.08](../27-spesialisasi-tambahan/08-goravel/TEORI.md) | Goravel untuk Go | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [27.09](../27-spesialisasi-tambahan/09-rustavel/TEORI.md) | Rustavel untuk Rust | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [28.01](../28-proyek-profesional/01-brief-dan-penerimaan/TEORI.md) | Brief, peran dan penerimaan | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [28.02](../28-proyek-profesional/02-irisan-inventaris/TEORI.md) | Irisan inventaris dan transaksi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [28.03](../28-proyek-profesional/03-operasi-dan-serah-terima/TEORI.md) | Operasi, pemulihan dan serah terima | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [29.01](../29-persiapan-karier/01-lowongan-dan-bukti/TEORI.md) | Lowongan dan bukti kompetensi | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [29.02](../29-persiapan-karier/02-portofolio-dan-technical-english/TEORI.md) | Portofolio dan technical English | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [29.03](../29-persiapan-karier/03-kolaborasi-dan-klien/TEORI.md) | Kolaborasi, estimasi dan klien | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |
| [29.04](../29-persiapan-karier/04-interview-dan-take-home/TEORI.md) | Interview dan take-home | IMPLEMENTED | IMPLEMENTED | IMPLEMENTED | VERIFIED |

## Indeks kompetensi

| ID | Bidang | Fase | Jalur | Prasyarat | Implementasi |
| --- | --- | --- | --- | --- | --- |
| [M00](#m00) | Orientasi dan progres | 1 | Inti | — | VERIFIED untuk lingkup sesi |
| [M01](#m01) | Komputer dan lingkungan pengembangan | 2 | Inti | M00 | VERIFIED untuk fondasi, pendalaman OS dan jaringan di M15 |
| [M02](#m02) | Pengantar pemrograman dan penalaran dasar | 2 | Inti | M01 | VERIFIED untuk lingkup sesi |
| [M03](#m03) | JavaScript dasar | 2 | Inti | M02 | VERIFIED untuk lingkup sesi |
| [M04](#m04) | JavaScript menengah dan runtime | 3–4 | Inti | M03 | VERIFIED untuk lingkup Modul 05 |
| [M05](#m05) | Struktur data dan algoritma | 3 | Inti | M03 | VERIFIED untuk lingkup Modul 06 |
| [M06](#m06) | Big O dan efisiensi algoritma | 3 dan 6 | Inti | M05 | IN_PROGRESS · Pengukuran JavaScript tersedia, lintas bahasa menyusul |
| [M07](#m07) | Struktur kode dan keputusan desain | 3 dan 6 | Inti | M03,M06 | VERIFIED untuk lingkup refactoring dan arsitektur |
| [M08](#m08) | Git, GitHub, dan alur kerja | 3 | Inti | M07 | VERIFIED · Git lokal, GitHub melalui praktikum manual |
| [M09](#m09) | HTML, CSS, dan browser | 4 | Inti | M03,M08 | VERIFIED untuk fixture dan panduan uji manual |
| [M10](#m10) | TypeScript rekayasa aplikasi | 4 | Inti | M04,M09 | VERIFIED untuk lingkup Modul 11 |
| [M11](#m11) | React dan frontend | 4 | Inti | M09,M10 | VERIFIED dengan batas Playwright |
| [M12](#m12) | Node.js, HTTP, dan backend | 5 | Inti | M04,M08 | VERIFIED untuk lingkup Modul 13 |
| [M13](#m13) | SQL dan PostgreSQL | 5 | Inti | M03,M12 | VERIFIED pada fixture PostgreSQL WASM |
| [M14](#m14) | Software engineering, kualitas, dan desain sistem | 3 dan 6 | Inti dan lanjutan | M07,M08,M11,M12,M13 | VERIFIED untuk fondasi rekayasa dan arsitektur |
| [M15](#m15) | Infrastruktur komputer, OS, jaringan, dan server | 3 dan 8 | Inti | M01,M08,M12 | VERIFIED untuk Bash dan jaringan lokal |
| [M16](#m16) | Kualitas dan pengujian otomatis | 3–10 | Inti | M03,M07 | IN_PROGRESS · Praktikum 17 aktif, cakupan lintas runtime menyusul |
| [M17](#m17) | Keamanan software defensif | 6 | Inti | M11,M12,M13,M14 | VERIFIED untuk latihan defensif |
| [M18](#m18) | Database, pertumbuhan, dan skalabilitas | 5–6 | Inti dan lanjutan | M13,M16,M17 | VERIFIED pada fixture PostgreSQL WASM |
| [M19](#m19) | Performance engineering | 6 | Inti | M06,M11,M12,M16,M17,M18 | VERIFIED |
| [M20](#m20) | Rust dan pemrograman sistem | 7 | Inti dan lanjutan | M03,M05,M06,M15,M16 | IN_PROGRESS · Fondasi Rust dan lab sistem teruji |
| [M21](#m21) | Container, DevOps, cloud, dan engineering produksi | 8 | Inti dan lanjutan | M15,M17,M19 | IN_PROGRESS · Artefak dan Terraform lokal teruji |
| [M22](#m22) | AI engineering | 9 | Inti | M12,M13,M16,M17 | VERIFIED untuk fixture lokal |
| [M23](#m23) | Keamanan AI | 6 dan 9 | Inti | M17,M22 | VERIFIED untuk fixture defensif |
| [M24](#m24) | Proyek profesional dan kesiapan kerja | 10 | Inti | M14,M16,M17,M21,M22,M23 | IN_PROGRESS · Starter default capstone teruji pada PostgreSQL native dan Chromium. Penguasaan dinilai dari proyek pelajar |
| [M25](#m25) | Spesialisasi pilihan dan teknologi alternatif | 4–10 | Pilihan dan alternatif | M09,M12,M13,M21 | IN_PROGRESS · Bundle Android lulus, pemeriksaan perangkat tertunda |

## Proyek dan pekerjaan berikutnya

P01 adalah [kalkulator pemula](../03-javascript-dasar/proyek-kalkulator/README.md). Program pengenalan dan eksperimen input tetap ada dalam sesi dasar. Proyek biaya, nilai, inventaris, dan CLI akan dibangun saat pelajar siap menerima input dan menguji beberapa skenario. Proyek A–F terhubung di [peta laboratorium](PETA-PROYEK.md). Proyek frontend, backend, security, Rust, AI, dan [capstone](rancangan-capstone.md) mengikuti prasyarat bidang pada tabel.

Bagian topik yang belum muncul di aset tertaut tetap dalam backlog bidang tersebut. Panduan pengerjaan berikutnya ada di [status pembangunan](BUILD-STATUS.md).

## M00

**Bidang** · Orientasi dan progres.
**Topik** · Workspace VS Code, pintu masuk, jurnal, tingkat 0–6, tutor 1–5, remedial, checkpoint, penilaian berdasarkan bukti, kebiasaan baca–prediksi–jalan–uji.
**Hasil pembelajaran** · Buka lingkungan belajar, catat bukti, putuskan satu kegiatan berikutnya.
**Materi dan praktikum tersedia** · [01.01](../01-orientasi/01-ruang-belajar/TEORI.md).
**Contoh kode** · [01.01](../01-orientasi/01-ruang-belajar/contoh.mjs).
**Pengujian yang tersedia** · [01.01](../01-orientasi/01-ruang-belajar/uji.test.mjs).
**Proyek terkait** · P01.
**Relevansi keamanan** · Inventaris sumber dan data latihan fiktif.
**Rujukan** · [R01](research/REFERENSI.md#r01), [R02](research/REFERENSI.md#r02), [R03](research/REFERENSI.md#r03), [R04](research/REFERENSI.md#r04).
**Verifikasi** · Lihat hasil validasi kode yang tertaut di BUILD-STATUS.

## M01

**Bidang** · Komputer dan lingkungan pengembangan.
**Topik** · Hardware, software, instruksi, CPU, RAM, storage, SSD/HDD, OS, Finder, filesystem, ekstensi, path absolut/relatif, terminal, shell, editor, working directory, source code, runtime, compiler/interpreter, V8, Node.js, npm, environment variables.
**Hasil pembelajaran** · Temukan berkas, jalankan program, amati proses, dan diagnosa folder kerja.
**Materi dan praktikum tersedia** · [01.01](../01-orientasi/01-ruang-belajar/TEORI.md), [02.01](../02-komputer-dan-terminal/01-file-dan-terminal/TEORI.md).
**Contoh kode** · [01.01](../01-orientasi/01-ruang-belajar/contoh.mjs), [02.01](../02-komputer-dan-terminal/01-file-dan-terminal/contoh.mjs).
**Pengujian yang tersedia** · [01.01](../01-orientasi/01-ruang-belajar/uji.test.mjs), [02.01](../02-komputer-dan-terminal/01-file-dan-terminal/uji.test.mjs).
**Proyek terkait** · P01.
**Relevansi keamanan** · Periksa jalur, gunakan file praktik, pahami batas proses.
**Rujukan** · [R02](research/REFERENSI.md#r02), [R03](research/REFERENSI.md#r03), [R05](research/REFERENSI.md#r05), [R07](research/REFERENSI.md#r07).
**Verifikasi** · Lihat hasil validasi kode yang tertaut di BUILD-STATUS.

## M02

**Bidang** · Pengantar pemrograman dan penalaran dasar.
**Topik** · Program, syntax, statement, expression, sumber, console.log, komentar, output, urutan instruksi, literal string/number/boolean/null/undefined, dekomposisi, pola, abstraksi, algoritma, pseudocode, flowchart, input–proses–output, trace table, kondisi, kasus tepi.
**Hasil pembelajaran** · Prediksi output dan ubah masalah sederhana menjadi instruksi yang bisa diuji.
**Materi dan praktikum tersedia** · [03.01](../03-javascript-dasar/01-halo-dunia/TEORI.md), [04.01](../04-logika-dan-problem-solving/01-alur-langkah/TEORI.md), [03.02](../03-javascript-dasar/02-nilai-dan-tipe/TEORI.md), [04.02](../04-logika-dan-problem-solving/02-algoritma-keranjang/TEORI.md).
**Contoh kode** · [03.01](../03-javascript-dasar/01-halo-dunia/01-contoh-pesan.js), [04.01](../04-logika-dan-problem-solving/01-alur-langkah/01-contoh-alur.js), [03.02](../03-javascript-dasar/02-nilai-dan-tipe/01-contoh-nilai.js), [04.02](../04-logika-dan-problem-solving/02-algoritma-keranjang/01-contoh-kategori.js).
**Pengujian yang tersedia** · [03.01](../03-javascript-dasar/01-halo-dunia/uji.test.mjs), [04.01](../04-logika-dan-problem-solving/01-alur-langkah/uji.test.mjs), [03.02](../03-javascript-dasar/02-nilai-dan-tipe/uji.test.mjs), [04.02](../04-logika-dan-problem-solving/02-algoritma-keranjang/uji.test.mjs).
**Proyek terkait** · P01.
**Relevansi keamanan** · Batas input, keadaan kosong, error sintaks dan logika.
**Rujukan** · [R06](research/REFERENSI.md#r06), [R08](research/REFERENSI.md#r08), [R09](research/REFERENSI.md#r09), [R10](research/REFERENSI.md#r10).
**Verifikasi** · Lihat hasil validasi kode yang tertaut di BUILD-STATUS.

## M03

**Bidang** · JavaScript dasar.
**Topik** · Variabel, let/const, tipe, konversi, aritmetika, perbandingan, logika, if/else if/else, for, while, break/continue, fungsi, parameter, argumen, return, scope, array, object, switch, perubahan nilai, breakpoint, watch dan call stack.
**Hasil pembelajaran** · Menulis dan menguji fungsi sederhana, memprediksi alur serta menangani kasus tepi yang ditentukan.
**Materi dan praktikum tersedia** · [03.03](../03-javascript-dasar/03-variabel/TEORI.md), [03.04](../03-javascript-dasar/04-konversi-tipe/TEORI.md), [03.05](../03-javascript-dasar/05-operator/TEORI.md), [03.06](../03-javascript-dasar/06-kondisi/TEORI.md), [03.07](../03-javascript-dasar/07-perulangan-for/TEORI.md), [03.08](../03-javascript-dasar/08-perulangan-while/TEORI.md), [03.09](../03-javascript-dasar/09-fungsi/TEORI.md), [03.10](../03-javascript-dasar/10-array/TEORI.md), [03.11](../03-javascript-dasar/11-object/TEORI.md), [04.02](../04-logika-dan-problem-solving/02-algoritma-keranjang/TEORI.md).
**Contoh kode** · [03.03](../03-javascript-dasar/03-variabel/01-contoh-stok.js), [03.04](../03-javascript-dasar/04-konversi-tipe/01-contoh-konversi.js), [03.05](../03-javascript-dasar/05-operator/01-contoh-operator.js), [03.06](../03-javascript-dasar/06-kondisi/01-contoh-percabangan.js), [03.07](../03-javascript-dasar/07-perulangan-for/01-contoh-akumulator.js), [03.08](../03-javascript-dasar/08-perulangan-while/01-contoh-while.js), [03.09](../03-javascript-dasar/09-fungsi/01-contoh-fungsi.js), [03.10](../03-javascript-dasar/10-array/01-contoh-array.js), [03.11](../03-javascript-dasar/11-object/01-contoh-objek.js), [04.02](../04-logika-dan-problem-solving/02-algoritma-keranjang/01-contoh-kategori.js).
**Pengujian yang tersedia** · [03.03](../03-javascript-dasar/03-variabel/uji.test.mjs), [03.04](../03-javascript-dasar/04-konversi-tipe/uji.test.mjs), [03.05](../03-javascript-dasar/05-operator/uji.test.mjs), [03.06](../03-javascript-dasar/06-kondisi/uji.test.mjs), [03.07](../03-javascript-dasar/07-perulangan-for/uji.test.mjs), [03.08](../03-javascript-dasar/08-perulangan-while/uji.test.mjs), [03.09](../03-javascript-dasar/09-fungsi/uji.test.mjs), [03.10](../03-javascript-dasar/10-array/uji.test.mjs), [03.11](../03-javascript-dasar/11-object/uji.test.mjs), [04.02](../04-logika-dan-problem-solving/02-algoritma-keranjang/uji.test.mjs).
**Proyek terkait** · P01.
**Relevansi keamanan** · Bedakan nilai salah dan ketiadaan; uji batas kontrak.
**Rujukan** · [R08](research/REFERENSI.md#r08), [R11](research/REFERENSI.md#r11), [R12](research/REFERENSI.md#r12), [R13](research/REFERENSI.md#r13), [R14](research/REFERENSI.md#r14), [R15](research/REFERENSI.md#r15), [R16](research/REFERENSI.md#r16), [R17](research/REFERENSI.md#r17), [R18](research/REFERENSI.md#r18), [R19](research/REFERENSI.md#r19).
**Verifikasi** · Lihat hasil validasi kode yang tertaut di BUILD-STATUS.

## M04

**Bidang** · JavaScript menengah dan runtime.
**Topik** · metode array/object/string/number, destructuring, spread/rest, JSON, try/catch dan strategi error, modul import/export, Promise, async/await, fetch, event loop dan pekerjaan I/O.
**Hasil pembelajaran** · Pisahkan data dan logika, tangani kegagalan, baca alur sinkron dan asinkron.
**Materi dan praktikum tersedia** · [Panduan Modul 05](../05-javascript-lanjutan/00-panduan.md).
**Contoh kode** · [JSON](../05-javascript-lanjutan/02-json/contoh.mjs), [scope](../05-javascript-lanjutan/04-scope-dan-closure/contoh.mjs), [Promise](../05-javascript-lanjutan/05-promise-dan-await/contoh.mjs).
**Pengujian yang tersedia** · [JSON](../05-javascript-lanjutan/02-json/uji.test.mjs), [scope](../05-javascript-lanjutan/04-scope-dan-closure/uji.test.mjs), [Promise](../05-javascript-lanjutan/05-promise-dan-await/uji.test.mjs).
**Proyek terkait** · A, katalog web.
**Relevansi keamanan** · Validasi JSON eksternal, timeout, error yang aman.
**Rujukan** · [R07](research/REFERENSI.md#r07), [R13](research/REFERENSI.md#r13), [R17](research/REFERENSI.md#r17), [R18](research/REFERENSI.md#r18), [R43](research/REFERENSI.md#r43).
**Verifikasi** · Contoh modul, kesalahan, async dan koleksi diuji. Lihat [bukti eksekusi](BUILD-STATUS.md).

## M05

**Bidang** · Struktur data dan algoritma.
**Topik** · Array, linked list, stack, queue, hash table, Set, Map, tree, binary tree, binary search tree, heap, graph, rekursi, sorting, searching, binary search, two pointers, sliding window, BFS, DFS, dynamic programming, greedy, optimasi dasar.
**Hasil pembelajaran** · Implementasi operasi inti, telusuri perilaku, pilih struktur berdasarkan distribusi dan operasi; latihan untuk data kosong, duplikat, batas, dan kontrak.
**Materi dan praktikum tersedia** · [Panduan Modul 06](../06-struktur-data-dan-big-o/00-panduan.md).
**Contoh kode** · [06.01](../06-struktur-data-dan-big-o/01-pencarian/contoh.mjs), [06.02](../06-struktur-data-dan-big-o/02-map-dan-set/contoh.mjs).
**Pengujian yang tersedia** · [06.01](../06-struktur-data-dan-big-o/01-pencarian/uji.test.mjs), [06.02](../06-struktur-data-dan-big-o/02-map-dan-set/uji.test.mjs).
**Proyek terkait** · A.
**Relevansi keamanan** · Batas input dan terminasi; uji operasi dan invarian.
**Rujukan** · [R09](research/REFERENSI.md#r09), [R10](research/REFERENSI.md#r10), [R17](research/REFERENSI.md#r17), [R20](research/REFERENSI.md#r20).
**Verifikasi** · Empat belas sesi, proyek, dan pembanding jumlah operasi. Lihat [bukti eksekusi](BUILD-STATUS.md).

## M06

**Bidang** · Big O dan efisiensi algoritma.
**Topik** · Laju pertumbuhan, ukuran input, waktu dan ruang, Big O, Big Omega, Big Theta, O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), O(n!), terbaik/terburuk/rata-rata, amortisasi; ulangi pada TypeScript dan Rust bila relevan.
**Hasil pembelajaran** · Hitung operasi, telusuri algoritma, ukur waktu dan memori, profilkan, bandingkan, dan jelaskan apakah perubahan layak.
**Materi dan praktikum tersedia** · [Big O](../06-struktur-data-dan-big-o/03-big-o/TEORI.md), [Performa](../20-performance-dan-scalability/00-panduan.md).
**Contoh kode** · [06.03](../06-struktur-data-dan-big-o/03-big-o/contoh.mjs) dan [benchmark](../06-struktur-data-dan-big-o/03-big-o/ukur.mjs).
**Pengujian yang tersedia** · [06.03](../06-struktur-data-dan-big-o/03-big-o/uji.test.mjs).
**Proyek terkait** · A, E.
**Relevansi keamanan** · Hindari konsumsi sumber daya tak terbatas; ukur data yang dibatasi.
**Rujukan** · [R10](research/REFERENSI.md#r10), [R21](research/REFERENSI.md#r21), [R22](research/REFERENSI.md#r22), [R23](research/REFERENSI.md#r23).
**Verifikasi** · Lihat hasil validasi kode yang tertaut di BUILD-STATUS.

## M07

**Bidang** · Struktur kode dan keputusan desain.
**Topik** · Penamaan, fungsi/modul, tanggung jawab file dan folder, separation of concerns, kohesi, coupling, arah dependensi, enkapsulasi, abstraksi, interface, dependensi, reuse, testability, maintainability, KISS, YAGNI, DRY, SOLID, utang teknis, anggaran kompleksitas, abstraksi/optimasi prematur, ADR.
**Hasil pembelajaran** · Buktikan manfaat dan biaya saat beralih dari satu berkas ke beberapa berkas, modul, layer, fitur, atau monolit modular. Gunakan checklist desain yang menguji biaya operasi dan keamanan.
**Materi dan praktikum tersedia** · [Batas modul](../05-javascript-lanjutan/01-batas-modul/TEORI.md), [Software engineering](../16-software-engineering/00-panduan.md), [Arsitektur](../18-software-architecture/00-panduan.md).
**Contoh kode** · [05.01](../05-javascript-lanjutan/01-batas-modul/contoh.mjs).
**Pengujian yang tersedia** · [05.01](../05-javascript-lanjutan/01-batas-modul/uji.test.mjs).
**Proyek terkait** · A, B, F.
**Relevansi keamanan** · Batasi dependensi, pisahkan efek samping dan izin.
**Rujukan** · [R07](research/REFERENSI.md#r07), [R19](research/REFERENSI.md#r19).
**Verifikasi** · Lihat hasil validasi kode yang tertaut di BUILD-STATUS.

## M08

**Bidang** · Git, GitHub, dan alur kerja.
**Topik** · Version control, repository, working tree, staging, commit, history, diff, undo, branch, merge, konflik, rebase, remote, pull request, code review, issue, project board, kolaborasi, .gitignore, release, SemVer, conventional commits.
**Hasil pembelajaran** · Uji perubahan kecil di repo lokal, tinjau diff, selesaikan konflik dan dokumentasikan PR.
**Materi dan praktikum tersedia** · [Panduan Git](../07-git-dan-github/00-panduan.md).
**Contoh kode** · —.
**Pengujian yang tersedia** · —.
**Proyek terkait** · A, F, capstone.
**Relevansi keamanan** · Review perubahan, hindari penyimpanan kredensial.
**Rujukan** · [R24](research/REFERENSI.md#r24).
**Verifikasi** · Empat tes menjalankan Git pada repo sementara dan bare remote lokal. Praktik PR dan issue tersedia melalui GitHub latihan.

## M09

**Bidang** · HTML, CSS, dan browser.
**Topik** · HTML semantik, heading/paragraf/link/gambar/list/tabel/form/input/button, ARIA, aksesibilitas, SEO, validasi; CSS syntax, selector, cascade, specificity, inheritance, box model, display, position, flexbox, grid, responsive/media query, tipografi, warna, spacing, custom property, transisi, animasi, arsitektur CSS; DOM/CSSOM, rendering pipeline, JS browser, events/bubbling/delegation, DevTools/Network, cookies/local/session storage dan keamanan browser.
**Hasil pembelajaran** · Buat halaman profil dan formulir, perbaiki layout melalui DevTools, uji perangkat dan keyboard.
**Materi dan praktikum tersedia** · [HTML](../08-html/00-panduan.md), [CSS](../09-css/00-panduan.md), [Browser](../10-javascript-browser/00-panduan.md).
**Contoh kode** · [HTML](../10-javascript-browser/01-formulir-stok/contoh.html), [CSS](../10-javascript-browser/01-formulir-stok/contoh.css), [DOM](../10-javascript-browser/01-formulir-stok/contoh.js).
**Pengujian yang tersedia** · [Uji browser](../10-javascript-browser/01-formulir-stok/uji.html).
**Proyek terkait** · Profil, landing bisnis, company profile, portofolio responsif.
**Relevansi keamanan** · Batas asal, data sensitif dan storage, semantik aksesibel.
**Rujukan** · [R26](research/REFERENSI.md#r26), [R27](research/REFERENSI.md#r27).
**Verifikasi** · Fixtures HTML/CSS dan Node lulus; interaksi keyboard dan visual mengikuti prosedur manual.

## M10

**Bidang** · TypeScript rekayasa aplikasi.
**Topik** · Static typing, inference, primitif, union/intersection, alias/interface, generic, utility type, narrowing/type guard, enum, module, declaration file, strict, advanced types, API dan arsitektur type-safe.
**Hasil pembelajaran** · Migrasikan contoh JavaScript, buktikan type checking strict dan bedakan tipe dari validasi runtime.
**Materi dan praktikum tersedia** · [Panduan TypeScript](../11-typescript/00-panduan.md).
**Contoh kode** · [Contoh TypeScript](../11-typescript/01-tipe-dan-validasi/contoh.mts).
**Pengujian yang tersedia** · [Tes runtime](../11-typescript/01-tipe-dan-validasi/uji.test.mjs) dan [strict typecheck](../11-typescript/01-tipe-dan-validasi/tsconfig.json).
**Proyek terkait** · B.
**Relevansi keamanan** · Validasi data lintas batas proses.
**Rujukan** · [R28](research/REFERENSI.md#r28).
**Verifikasi** · Type checking strict dan tiga tes baru menguji kontrak tipe dan validasi runtime.

## M11

**Bidang** · React dan frontend.
**Topik** · Komponen, JSX, props, state, event, conditional rendering, list/key, controlled forms, hooks useState/useEffect/useRef/useMemo/useCallback, Context, custom hook, routing, data fetching, error boundary, state management, performa, aksesibilitas, testing komponen, arsitektur; React Router, TanStack Query, Zustand, Tailwind setelah CSS, Next.js setelah React, Playwright.
**Hasil pembelajaran** · Buat aplikasi web, kelola state lokal dulu, uji komponen/keyboard/browser, ukur kinerja sebelum memoization.
**Materi dan praktikum tersedia** · [Modul 12](../12-frontend-engineering/00-panduan.md).
**Contoh kode** · [Katalog React](../12-frontend-engineering/01-reaktivitas/katalog.tsx), [rute dan data React](../12-frontend-engineering/01-reaktivitas/aplikasi.tsx), [route handler Next](../12-frontend-engineering/04-next/app/api/agenda/route.js).
**Pengujian yang tersedia** · [Komponen](../12-frontend-engineering/01-reaktivitas/katalog.test.tsx), [integrasi DOM simulasi](../12-frontend-engineering/01-reaktivitas/aplikasi.test.tsx), [Playwright](../12-frontend-engineering/01-reaktivitas/uji-browser/katalog.spec.ts).
**Proyek terkait** · Task manager, katalog, dashboard, B.
**Relevansi keamanan** · Output aman, permission dan privasi di UI.
**Rujukan** · [R27](research/REFERENSI.md#r27), [R29](research/REFERENSI.md#r29), [R40](research/REFERENSI.md#r40).
**Verifikasi** · Build React dan Next, empat tes Vitest dan empat respons Next produksi telah dicek. Playwright berhenti saat meluncurkan Chromium karena batas sandbox macOS.

## M12

**Bidang** · Node.js, HTTP, dan backend.
**Topik** · Node/server-side, architecture, event loop, modul, filesystem, env, paket, HTTP request/response/headers/status/metode dan REST, routing/middleware, validasi/error, autentikasi/otorisasi, sessions/cookies/JWT, password hashing, rate limit, uploads, pagination/filter/sort, cache, jobs, WebSocket, webhooks, GraphQL, gRPC, logging, OpenAPI, Express, integrasi, NestJS setelah fondasi.
**Hasil pembelajaran** · Bangun server HTTP bawaan lalu REST Express. Uji respons, izin, kegagalan, dan kontrak sebelum integrasi.
**Materi dan praktikum tersedia** · [Panduan backend](../13-backend-engineering/00-panduan.md).
**Contoh kode** · [Node bawaan](../13-backend-engineering/01-http-dan-express/native.mjs) dan [Express](../13-backend-engineering/01-http-dan-express/express.mjs).
**Pengujian yang tersedia** · [Baseline tes](../13-backend-engineering/01-http-dan-express/baseline.test.mjs).
**Proyek terkait** · Server HTTP, CRUD REST, auth, upload, API database, jobs, B.
**Relevansi keamanan** · Validasi, sesi, kredensial, batas ukuran dan hak akses.
**Rujukan** · [R25](research/REFERENSI.md#r25), [R30](research/REFERENSI.md#r30), [R41](research/REFERENSI.md#r41), [R42](research/REFERENSI.md#r42), [R43](research/REFERENSI.md#r43).
**Verifikasi** · [Modul backend](../13-backend-engineering/00-panduan.md) lulus baseline Node/Express dan tes tambahan untuk REST, sesi, operasi, dan protokol.

## M13

**Bidang** · SQL dan PostgreSQL.
**Topik** · Relasi, tabel/baris/kolom, ERD, model konseptual/logis/fisik, kardinalitas, PK/FK/composite/unique, constraint dan referential integrity, SQL SELECT/INSERT/UPDATE/DELETE/WHERE/JOIN/GROUP BY/ORDER BY/subquery, normalisasi/denormalisasi, ACID, transaksi/isolation, migrasi, pooling, backup/restore, Prisma sesudah SQL, Drizzle pembanding.
**Hasil pembelajaran** · Desain dan migrasikan database, query, tes transaksi, hubungkan API, jelaskan bentuk dan integritas data.
**Materi dan praktikum tersedia** · [Panduan basis data](../14-database-engineering/00-panduan.md).
**Contoh kode** · —.
**Pengujian yang tersedia** · —.
**Proyek terkait** · API database, B, C.
**Relevansi keamanan** · Roles, least privilege, SQL berparameter dan migrasi aman.
**Rujukan** · [R31](research/REFERENSI.md#r31), [R32](research/REFERENSI.md#r32).
**Verifikasi** · SQL, constraints, transaksi, dump logis dan ORM lulus pada PGlite. Inisialisasi PostgreSQL native tertahan oleh izin shared memory.

## M14

**Bidang** · Software engineering, kualitas, dan desain sistem.
**Topik** · SDLC, kebutuhan fungsional/nonfungsional, user stories, acceptance criteria, spesifikasi, decomposition, modularity, clean code, error/logging, design pattern, DI, refactoring, debt, review/dokumentasi/kolaborasi, Agile/Scrum/Kanban, release. Saat terbukti perlu: layer, feature-based, monolit modular, Clean/Hexagonal, DDD, dependency inversion, service boundary, event-driven, distributed systems, microservices, queue/broker, cache, CAP, consistency, availability, fault tolerance, load balancing, system design dan trade-off.
**Hasil pembelajaran** · Desain solusi sederhana, evaluasi desain, buktikan pemisahan, dokumentasikan konsekuensi. Uji kebutuhan dengan skenario nyata dan simulasi gagal.
**Materi dan praktikum tersedia** · [Software engineering](../16-software-engineering/00-panduan.md), [Arsitektur](../18-software-architecture/00-panduan.md).
**Contoh kode** · [05.01](../05-javascript-lanjutan/01-batas-modul/contoh.mjs).
**Pengujian yang tersedia** · [05.01](../05-javascript-lanjutan/01-batas-modul/uji.test.mjs).
**Proyek terkait** · B, F, capstone.
**Relevansi keamanan** · Threat modeling dan isolasi komponen.
**Rujukan** · [R07](research/REFERENSI.md#r07), [R19](research/REFERENSI.md#r19), [R35](research/REFERENSI.md#r35).
**Verifikasi** · Tes refactoring, kompatibilitas, dan empat kontrak arsitektur lulus.

## M15

**Bidang** · Infrastruktur komputer, OS, jaringan, dan server.
**Topik** · CPU, hierarki RAM, storage, SSD/HDD dan filesystem, proses/thread, alokasi, virtual memory, I/O, resource usage; Linux/macOS, permissions, users/groups, signals/services, log, shell script, package manager/env; OSI dan TCP/IP, IP/subnet, port, DNS, DHCP, routing, TCP/UDP, TLS/HTTPS, SSH, siklus HTTP, proxy/balancer/firewall/NAT; web/app server, konfigurasi dan limit, pengelolaan proses, health check, restart, shutdown, hardening.
**Hasil pembelajaran** · Amati sumber daya, jelaskan siklus URL hingga respons, kelola proses lokal dan cek kondisi gagal. Mach/zsh di macOS menjadi titik awal; Linux diuji di lingkungan lokal.
**Materi dan praktikum tersedia** · [Modul 21](../21-infrastruktur-dan-networking/00-panduan.md), [01.01](../01-orientasi/01-ruang-belajar/TEORI.md), [02.01](../02-komputer-dan-terminal/01-file-dan-terminal/TEORI.md) dan [21.01 Bash](../21-infrastruktur-dan-networking/01-argumen-shell/TEORI.md).
**Contoh kode** · [Proxy loopback](../21-infrastruktur-dan-networking/03-jalur-koneksi/layanan.mjs), [Bash](../21-infrastruktur-dan-networking/01-argumen-shell/contoh.sh).
**Pengujian yang tersedia** · [Tes TLS dan kesiapan](../21-infrastruktur-dan-networking/03-jalur-koneksi/uji.test.mjs), [Tes Bash](../21-infrastruktur-dan-networking/01-argumen-shell/uji.test.mjs).
**Proyek terkait** · D.
**Relevansi keamanan** · Izin, TLS, binding lokal, batas layanan dan log aman.
**Rujukan** · [R03](research/REFERENSI.md#r03), [R22](research/REFERENSI.md#r22), [R25](research/REFERENSI.md#r25), [R33](research/REFERENSI.md#r33).
**Verifikasi** · Bukti Bash, lookup, TLS, dan proxy tersedia. Operasi yang khusus Linux mengikuti praktikum mandiri.

## M16

**Bidang** · Kualitas dan pengujian otomatis.
**Topik** · Unit, integration, E2E, component, API, contract, regression, smoke, performance, load, stress, accessibility, security, TDD, BDD, mock, stub, fixture, coverage, continuous testing. Node test runner, Vitest, Jest jika relevan, Testing Library, Playwright; strict type check, SQL schema/query/transaction, Rust check/test/clippy/fmt.
**Hasil pembelajaran** · Tulis pengujian yang gagal pada kesalahan yang dikaitkan dengan perilaku, lakukan reproduksi dan verifikasi regresi.
**Materi dan praktikum tersedia** · [Modul testing](../17-testing-dan-quality/00-panduan.md), [Proyek F](../16-software-engineering/proyek-refactoring/README.md).
**Contoh kode** · [01.01](../01-orientasi/01-ruang-belajar/contoh.mjs), [02.01](../02-komputer-dan-terminal/01-file-dan-terminal/contoh.mjs), [03.01](../03-javascript-dasar/01-halo-dunia/01-contoh-pesan.js), [04.01](../04-logika-dan-problem-solving/01-alur-langkah/01-contoh-alur.js), [03.02](../03-javascript-dasar/02-nilai-dan-tipe/01-contoh-nilai.js), [03.03](../03-javascript-dasar/03-variabel/01-contoh-stok.js), [03.04](../03-javascript-dasar/04-konversi-tipe/01-contoh-konversi.js), [03.05](../03-javascript-dasar/05-operator/01-contoh-operator.js), [03.06](../03-javascript-dasar/06-kondisi/01-contoh-percabangan.js), [03.07](../03-javascript-dasar/07-perulangan-for/01-contoh-akumulator.js), [03.08](../03-javascript-dasar/08-perulangan-while/01-contoh-while.js), [03.09](../03-javascript-dasar/09-fungsi/01-contoh-fungsi.js), [03.10](../03-javascript-dasar/10-array/01-contoh-array.js), [03.11](../03-javascript-dasar/11-object/01-contoh-objek.js), [04.02](../04-logika-dan-problem-solving/02-algoritma-keranjang/01-contoh-kategori.js), [06.01](../06-struktur-data-dan-big-o/01-pencarian/contoh.mjs), [06.02](../06-struktur-data-dan-big-o/02-map-dan-set/contoh.mjs), [06.03](../06-struktur-data-dan-big-o/03-big-o/contoh.mjs), [05.01](../05-javascript-lanjutan/01-batas-modul/contoh.mjs).
**Pengujian yang tersedia** · [01.01](../01-orientasi/01-ruang-belajar/uji.test.mjs), [02.01](../02-komputer-dan-terminal/01-file-dan-terminal/uji.test.mjs), [03.01](../03-javascript-dasar/01-halo-dunia/uji.test.mjs), [04.01](../04-logika-dan-problem-solving/01-alur-langkah/uji.test.mjs), [03.02](../03-javascript-dasar/02-nilai-dan-tipe/uji.test.mjs), [03.03](../03-javascript-dasar/03-variabel/uji.test.mjs), [03.04](../03-javascript-dasar/04-konversi-tipe/uji.test.mjs), [03.05](../03-javascript-dasar/05-operator/uji.test.mjs), [03.06](../03-javascript-dasar/06-kondisi/uji.test.mjs), [03.07](../03-javascript-dasar/07-perulangan-for/uji.test.mjs), [03.08](../03-javascript-dasar/08-perulangan-while/uji.test.mjs), [03.09](../03-javascript-dasar/09-fungsi/uji.test.mjs), [03.10](../03-javascript-dasar/10-array/uji.test.mjs), [03.11](../03-javascript-dasar/11-object/uji.test.mjs), [04.02](../04-logika-dan-problem-solving/02-algoritma-keranjang/uji.test.mjs), [06.01](../06-struktur-data-dan-big-o/01-pencarian/uji.test.mjs), [06.02](../06-struktur-data-dan-big-o/02-map-dan-set/uji.test.mjs), [06.03](../06-struktur-data-dan-big-o/03-big-o/uji.test.mjs), [05.01](../05-javascript-lanjutan/01-batas-modul/uji.test.mjs).
**Proyek terkait** · A–F, capstone.
**Relevansi keamanan** · Tes regresi defensif dan pemindaian dependency, rahasia serta source.
**Rujukan** · [R19](research/REFERENSI.md#r19), [R27](research/REFERENSI.md#r27), [R35](research/REFERENSI.md#r35), [R37](research/REFERENSI.md#r37), [R38](research/REFERENSI.md#r38).
**Verifikasi** · Lihat hasil validasi kode yang tertaut di BUILD-STATUS.

## M17

**Bidang** · Keamanan software defensif.
**Topik** · CIA, threat modeling, attack surface, risiko, kontrol, least privilege, defense in depth, default aman, zero trust, OWASP dan ASVS; XSS/CSRF/SQLi/SSRF/IDOR, akses, autentikasi dan sesi, cookie, CORS, CSP, clickjacking, encoding, validasi, upload, API, rate limit, penyimpanan kata sandi. Supply chain, secret, konfigurasi, container/cloud/TLS/cert, backup, logging, respons insiden, vulnerability management, review, static/dynamic analysis, scanning, tes regresi, kesadaran phishing dan penyalahgunaan berbantu AI.
**Hasil pembelajaran** · Telusuri risiko pada contoh lokal, terapkan kontrol, uji hasil dan catat risiko tersisa. Gunakan data sintetis dan regresi kontrol defensif.
**Materi dan praktikum tersedia** · [Panduan defensif](../19-cybersecurity/00-panduan.md).
**Contoh kode** · [Kontrol akses dan log](../19-cybersecurity/02-kontrol-aplikasi/kontrol.mjs).
**Pencegahan tambahan** · [Brute force, phishing, dan malware](../19-cybersecurity/PENCEGAHAN.md) mencakup simulasi pembatasan login, penilaian pesan fiktif, dan pemulihan file uji.
**Pengujian yang tersedia** · [Regresi kontrol](../19-cybersecurity/02-kontrol-aplikasi/uji.test.mjs) dan [keputusan pembatasan login](../19-cybersecurity/02-kontrol-aplikasi/batas-login.test.mjs).
**Proyek terkait** · Auth aman, RBAC, validasi, API aman, regresi, integrasi AI aman.
**Relevansi keamanan** · Kontrol di batas data, izin, dan operasi.
**Rujukan** · [R34](research/REFERENSI.md#r34), [R35](research/REFERENSI.md#r35), [R36](research/REFERENSI.md#r36).
**Verifikasi** · Dua tes defensif lulus meliputi pemilik, reviewer yang ditugaskan, scope dan field log.

## M18

**Bidang** · Database, pertumbuhan, dan skalabilitas.
**Topik** · B-tree, composite index, selektivitas, EXPLAIN/EXPLAIN ANALYZE, N+1, join, cursor pagination, batch, pool, monitoring; ukuran basis data/tabel/indeks, VACUUM, autovacuum, bloat, deduplikasi, retensi, lifecycle, arsip, kedaluwarsa/hapus, partisi, histori/log/backup, proyeksi storage. Vertical/horizontal, replica/replication, sharding, caching, materialized view, isolasi workload, perencanaan. Isolation/deadlock, backup/restore/PITR, migrasi, recovery/DR, verifikasi integritas, role/koneksi/secret/enkripsi/audit/backup aman.
**Hasil pembelajaran** · Bedakan volume, skema, indeks, query, log, duplikasi, dan file. Ukur sebelum mengubah, justifikasi setiap indeks, uji pemulihan dan pilih kapasitas sesuai bukti.
**Materi dan praktikum tersedia** · [Transaksi dan rencana](../14-database-engineering/03-transaksi-dan-indeks/TEORI.md), [Pertumbuhan dan pemulihan](../14-database-engineering/04-pertumbuhan-dan-pemulihan/TEORI.md).
**Contoh kode** · —.
**Pengujian yang tersedia** · —.
**Proyek terkait** · C, B.
**Relevansi keamanan** · Data sintetis, peran minimum, migrasi dan backup terkendali.
**Rujukan** · [R31](research/REFERENSI.md#r31), [R32](research/REFERENSI.md#r32), [R35](research/REFERENSI.md#r35).
**Verifikasi** · Rencana, indeks, retensi, partisi dan dump logis dipraktikkan pada fixture. Runner native masih belum teruji.

## M19

**Bidang** · Performance engineering.
**Topik** · CPU, RAM, I/O, jaringan, profiler/benchmark, load/stress, latency, throughput, concurrency, memory leak, garbage collection, database, frontend, backend, cache, baseline, p50/p95 dan batas eksperimen.
**Hasil pembelajaran** · Buktikan bottleneck dengan baseline dan profiling, ubah satu faktor, ukur ulang dan jelaskan trade-off.
**Materi dan praktikum tersedia** · [Modul 20](../20-performance-dan-scalability/00-panduan.md), [06.03](../06-struktur-data-dan-big-o/03-big-o/TEORI.md).
**Contoh kode** · [Baseline](../20-performance-dan-scalability/01-baseline-dan-profil/baseline.mjs), [Beban lokal](../20-performance-dan-scalability/02-beban-lokal/beban.mjs), [06.03](../06-struktur-data-dan-big-o/03-big-o/contoh.mjs).
**Pengujian yang tersedia** · [Tes baseline](../20-performance-dan-scalability/01-baseline-dan-profil/uji.test.mjs), [Tes beban](../20-performance-dan-scalability/02-beban-lokal/uji.test.mjs), [06.03](../06-struktur-data-dan-big-o/03-big-o/uji.test.mjs).
**Proyek terkait** · [E](../20-performance-dan-scalability/05-final-project.md).
**Relevansi keamanan** · Beban dibatasi ke layanan lokal; data dan kredensial dipisah.
**Rujukan** · [R21](research/REFERENSI.md#r21), [R22](research/REFERENSI.md#r22), [R23](research/REFERENSI.md#r23), [R31](research/REFERENSI.md#r31).
**Verifikasi** · Lihat hasil validasi kode yang tertaut di BUILD-STATUS.

## M20

**Bidang** · Rust dan pemrograman sistem.
**Topik** · Toolchain/rustup/Cargo, variabel/mutability/tipe/fungsi/expression/control flow, ownership/borrowing/reference/lifetime, struct/enum/pattern, Option/Result, collection/string/iterator, trait/generic/module/crate/test/doc, Box/Rc/Arc/RefCell/interior mutability, thread/message/shared state/Send/Sync, async/future, error design, memory layout, unsafe/FFI/macro/procedural macro, advanced lifetimes, optimasi/profiling, Tokio/Axum/Serde/SQLx/Tonic/Tracing/Criterion/WebAssembly/workspace.
**Hasil pembelajaran** · Bangun tool, parser dan servis, ukur algoritma, jelaskan memori dan thread serta buktikan hasil cargo check/test/clippy/fmt.
**Materi dan praktikum tersedia** · [Rust](../23-rust-engineering/00-panduan.md) dan [systems](../24-systems-programming/00-panduan.md).
**Contoh kode** · [Parser Rust](../23-rust-engineering/lab/src/lib.rs), [Axum](../23-rust-engineering/servis/src/lib.rs), [SQLx](../23-rust-engineering/servis/src/postgres.rs) dan [framing](../24-systems-programming/lab/src/frame.rs).
**Pengujian yang tersedia** · [CLI](../23-rust-engineering/lab/tests/cli.rs), [HTTP](../23-rust-engineering/servis/tests/http.rs), [SQLx](../23-rust-engineering/servis/tests/postgres.rs), [TCP](../24-systems-programming/lab/tests/loopback.rs) dan [WASM](../24-systems-programming/lab/uji-wasm.mjs).
**Proyek terkait** · Rust CLI, parser, concurrent processing, REST, database, proyek sistem.
**Relevansi keamanan** · Audit batas unsafe dan FFI, integritas data.
**Rujukan** · [R37](research/REFERENSI.md#r37).
**Verifikasi** · Rust check, fmt, Clippy, parser/CLI/HTTP, rollback SQLx, TCP, ABI C dan WASM dijalankan. Lab lanjutan meliputi Tonic, procedural macro dan Criterion dengan Cargo workspace.

## M21

**Bidang** · Container, DevOps, cloud, dan engineering produksi.
**Topik** · Docker image/container, volume, network, Compose, multi-stage, keamanan/optimasi image/env; compute/storage/network/managed DB, cloud models/IAM/permission, IaC/Terraform, provisioning, biaya, monitoring; CI/CD/GitHub Actions/build/deploy, Kubernetes setelah container, release, rollback, blue-green/canary, monitoring/logging/metrics/tracing/alerting, observability, availability/reliability/recovery/backup/DR/incident. Perencanaan CPU/RAM/storage/network/database/concurrency/RPS/growth/cost; skala vertikal/horizontal dengan bukti.
**Hasil pembelajaran** · Jelaskan source ke produksi, jalankan deployment lokal, amati, pulihkan, dan estimasi kapasitas dengan data. Mulai dari runtime/server/Linux sebelum Docker, dan deployment sederhana sebelum orchestration.
**Materi dan praktikum tersedia** · [Draf panduan](../22-devops-dan-cloud/00-panduan.md).
**Contoh kode** · [Compose](../22-devops-dan-cloud/02-kontainer/compose.yml), [Workflow](../22-devops-dan-cloud/03-ci-dan-rilis/workflow-contoh.yml), [Terraform](../22-devops-dan-cloud/04-cloud-dan-iac/main.tf), [Deployment](../22-devops-dan-cloud/05-orkestrasi-dan-pemulihan/deployment.yaml).
**Pengujian yang tersedia** · [Health HTTP](../22-devops-dan-cloud/02-kontainer/test/uji.test.mjs), [Kontrak YAML](../22-devops-dan-cloud/01-konfigurasi-yaml/uji.py).
**Proyek terkait** · D, E, capstone.
**Relevansi keamanan** · Isolasi, IAM, secrets, image dan pipeline aman.
**Rujukan** · [R22](research/REFERENSI.md#r22), [R25](research/REFERENSI.md#r25), [R32](research/REFERENSI.md#r32), [R33](research/REFERENSI.md#r33), [R35](research/REFERENSI.md#r35), [R38](research/REFERENSI.md#r38), [R39](research/REFERENSI.md#r39).
**Verifikasi** · Tes Node/YAML, Compose config, Kustomize dan Terraform lokal lulus. Workflow lolos actionlint. Docker Engine, GitHub Actions runner dan rollout klaster belum diuji.

## M22

**Bidang** · AI engineering.
**Topik** · AI/ML/deep learning, LLM, token, konteks, embedding, vector search, prompting, keluaran terstruktur, function/tool calling, RAG/vector DB, model/API, arsitektur/agent/orchestration, human-in-the-loop, evaluasi/hallucination/limits, privasi, harga/latensi/reliability/observability.
**Hasil pembelajaran** · Bangun chatbot, RAG, dan integrasi tool berizin terbatas. Uji output tidak valid, mutu retrieval, biaya, dan latensi; verifikasi versi API resmi saat mulai.
**Materi dan praktikum tersedia** · [Modul 25](../25-ai-engineering/00-panduan.md).
**Contoh kode** · [Asisten](../25-ai-engineering/lab/asisten.mjs), [retrieval](../25-ai-engineering/lab/retrieval.mjs) dan [adapter model](../25-ai-engineering/lab/provider.mjs). [Praktikum pgvector](../25-ai-engineering/lab-vektor/vektor.test.mjs) memakai vektor sintetis.
**Pengujian yang tersedia** · [Regresi AI](../25-ai-engineering/lab/uji.test.mjs) dan [evaluasi](../25-ai-engineering/lab/eval.mjs).
**Proyek terkait** · Chatbot, tanya dokumen, RAG, tool, aplikasi bisnis AI, evaluasi.
**Relevansi keamanan** · Kontrol data, validasi schema, pengawasan manusia.
**Rujukan** · [R36](research/REFERENSI.md#r36).
**Verifikasi** · Enam tes aplikasi dan satu tes pgvector lulus. Dataset lokal mencapai 5/5 label dan 3/3 isi berbasis bukti. Adapter penyedia diuji dengan transport fixture.

## M23

**Bidang** · Keamanan AI.
**Topik** · Prompt injection langsung/tidak langsung, jailbreak awareness, tool misuse/excessive agency, eksfiltrasi dan kebocoran, output tidak tepercaya, supply chain model, kesadaran RAG poisoning, retrieval dan akses, sandbox/batas tool, human approval, keamanan input, evaluasi defensif, threat modeling dan penilaian kontrol dengan data sintetis.
**Hasil pembelajaran** · Demonstrasikan kontrol lokal: otorisasi, izin tool minimum, allowlist, validasi input/output, isolasi, audit, dan evaluasi regresi.
**Materi dan praktikum tersedia** · [Modul 26](../26-ai-security/00-panduan.md).
**Contoh kode** · [ACL dan release gate](../26-ai-security/lab/kebijakan.mjs).
**Pengujian yang tersedia** · [Uji akses, peninjauan dan audit](../26-ai-security/lab/uji.test.mjs).
**Proyek terkait** · Integrasi AI aman, evaluasi.
**Relevansi keamanan** · Risiko lintas sumber konteks, pengungkapan, dan tindakan tanpa izin.
**Rujukan** · [R35](research/REFERENSI.md#r35), [R36](research/REFERENSI.md#r36).
**Verifikasi** · Enam tes kontrol defensif lulus. Gate menggunakan fixture satu proses tanpa efek eksternal.

## M24

**Bidang** · Proyek profesional dan kesiapan kerja.
**Topik** · Jalur frontend/backend/full-stack/software/systems/Rust/DevOps/cloud/security/AI/QA/database; analisis lowongan dan skill map, portfolio GitHub, dokumentasi/demo, resume/CV, LinkedIn, technical English, estimasi, task breakdown, requirement, kolaborasi/review, technical/coding/DS/system design/behavioral interview, take-home, debugging interview, presentasi, evaluasi.
**Hasil pembelajaran** · Terangkan keputusan, tunjukkan bukti karya mandiri, jalankan demo, dan jawab variasi teknis tanpa mengandalkan daftar framework.
**Materi dan praktikum tersedia** · [Capstone](../28-proyek-profesional/00-panduan.md) dan [karier](../29-persiapan-karier/00-panduan.md).
**Contoh kode** · [HTTP inventaris](../28-proyek-profesional/lab/api.mjs), [transaksi](../28-proyek-profesional/lab/repository.mjs) dan [paket bukti](../29-persiapan-karier/lab/PAKET-BUKTI.md).
**Pengujian yang tersedia** · [Integrasi HTTP–data](../28-proyek-profesional/lab/uji.test.mjs) dan [uji bukti karier](../29-persiapan-karier/lab/uji.test.mjs).
**Proyek terkait** · Capstone.
**Relevansi keamanan** · Contoh data fiktif, akses demo, kebijakan publikasi data.
**Rujukan** · [R19](research/REFERENSI.md#r19), [R24](research/REFERENSI.md#r24), [R35](research/REFERENSI.md#r35).
**Verifikasi** · Capstone lulus tiga tes HTTP, database satu koneksi dan DOM simulasi. Dua tes bukti karier lulus. UI browser dan transaksi native lintas koneksi belum diperiksa.

## M25

**Bidang** · Spesialisasi pilihan dan teknologi alternatif.
**Topik** · Vue, Laravel PHP, Laravel Go, Laravel Rust, React Native, Redis, MongoDB, Go, Python, Jest, Goravel, dan Rustavel. Jalur inti mencatat GraphQL dan WebSocket di M12, Drizzle di M13, Kubernetes di M21, dan state management di M11.
**Hasil pembelajaran** · Bandingkan kebutuhan, biaya, kelebihan/kekurangan, prasyarat, dan indikasi kelayakan. Pilih satu eksperimen sesuai kebutuhan nyata.
**Materi dan praktikum tersedia** · [Modul 27](../27-spesialisasi-tambahan/00-panduan.md).
**Contoh kode** · [PHP/Laravel](../27-spesialisasi-tambahan/lab/php/uji.php), [Go](../27-spesialisasi-tambahan/lab/go/handler.go), [Python](../27-spesialisasi-tambahan/lab/python/ringkas.py), [Vue](../27-spesialisasi-tambahan/lab/web/vue.mjs) dan [React Native](../27-spesialisasi-tambahan/lab/native/App.jsx).
**Pengujian yang tersedia** · [Redis dan MongoDB](../27-spesialisasi-tambahan/lab/web/basis-data.test.mjs), [SSR Vue](../27-spesialisasi-tambahan/lab/web/vue.test.mjs), [Jest](../27-spesialisasi-tambahan/lab/web/status.test.cjs), [Go](../27-spesialisasi-tambahan/lab/go/handler_test.go), dan [Python](../27-spesialisasi-tambahan/lab/python/test_ringkas.py).
**Proyek terkait** · Proyek pilihan dengan ADR.
**Relevansi keamanan** · Periksa permukaan baru, izin dan rantai pasok.
**Rujukan** · [R28](research/REFERENSI.md#r28), [R29](research/REFERENSI.md#r29), [R31](research/REFERENSI.md#r31), [R33](research/REFERENSI.md#r33), [R35](research/REFERENSI.md#r35).
**Verifikasi** · PHP, komponen routing Laravel, Python, Go, Vue, Jest, Redis dan MongoDB diuji. Lab 27.06–27.09 lulus tes Go dasar, migrasi Laravel PHP dengan SQLite, routing Goravel dan routing Rustavel. Contoh UI React Native perlu uji pada runtime native.

## Penguasaan bahasa dan teknologi

Bagian ini memperinci spesifikasi bahasa, sintaks, semantik, dan framework pada bidang M00–M25. Status **lab awal** berlaku untuk aktivitas yang tertaut. **Dipetakan** berarti pekerjaan implementasi pada kolom bukti masih harus dibuat. [Referensi cepat](../01-orientasi/referensi-bahasa.md) dipakai sebagai pendamping, lalu gunakan [rubrik](../30-progres-belajar/README.md#bukti-penguasaan-bahasa-dan-framework) untuk menilai teori, prediksi, hasil tes, diagnosis, alternatif, dan penerapan baru.

| Bahasa atau format | Penempatan dan prasyarat | Cakupan dan bentuk bukti |
| --- | --- | --- |
| JavaScript | M02–M06 setelah orientasi, lalu M09 dan M12 pada host berbeda | **Lab awal.** [03.01](../03-javascript-dasar/01-halo-dunia/TEORI.md) hingga [04.02](../04-logika-dan-problem-solving/02-algoritma-keranjang/TEORI.md) membahas aturan sintaks, keyword, identifier, literal, expression dan statement, tipe, variabel, operator, alur, fungsi, scope, array dan object. [05.01](../05-javascript-lanjutan/01-batas-modul/TEORI.md) dan [03.12–05.07](../03-javascript-dasar/12-tata-bahasa/TEORI.md) menambah grammar, modul, error, lexical scope, hoisting dan TDZ, closure, call stack, execution context, memori terjangkau dan GC, Promise, async/await, event loop dan microtask, serta callback map/filter. [Lab browser](../10-javascript-browser/01-formulir-stok/TEORI.md) dan [lab HTTP](../13-backend-engineering/01-http-dan-express/TEORI.md) memperlihatkan API host. Backlog meliputi metode string/number/array/object, dates, prototype dan chain, class, iterator, generator, destructuring, spread/rest, fetch dengan timeout, JIT/AST/kompilasi dan profiling memori, pengiriman paket/format/lint serta keamanan lanjutan. Bukti lanjutan berupa CLI dan fitur browser. |
| HTML | M09 setelah JavaScript awal, sebelum DOM dan React | **Lab awal.** [Formulir](../10-javascript-browser/01-formulir-stok/TEORI.md) menguji struktur dokumen, tag, element, attribute, nesting, HTML parsing/DOM, perilaku, form dan aksesibilitas. Backlog mencakup multimedia, tabel, semantik halaman penuh, aturan validasi HTML, SEO dan aksesibilitas lanjutan. Bukti proyek halaman profil, katalog dan formulir keyboard. [R26](research/REFERENSI.md#r26), [R27](research/REFERENSI.md#r27), [R49](research/REFERENSI.md#r49). |
| CSS | M09 setelah HTML dasar, sebelum Tailwind | **Lab awal.** [Formulir](../10-javascript-browser/01-formulir-stok/TEORI.md) memperkenalkan selector, property, nilai, unit, cascade, specificity, inheritance dan grid. Backlog box model, normal flow, display/positioning, flexbox, grid lanjutan, responsive, media dan container query, custom properties, pseudo-classes/elements, transisi, animasi, arsitektur CSS, rendering dan performa. Ukur tata letak dan cascade melalui DevTools sebelum menambah utility. [R50](research/REFERENSI.md#r50), [R54](research/REFERENSI.md#r54), [R75](research/REFERENSI.md#r75). |
| TypeScript | M10 setelah fungsi, objek, dan validasi JavaScript, sebelum React | **Lab awal.** [Tipe dan validasi input](../11-typescript/01-tipe-dan-validasi/TEORI.md) menguji annotation, union, inference dari alur, narrowing, diagnostic, strict, compiler config, dan perbedaan pemeriksaan statis dengan runtime validation. Backlog interface/alias skala proyek, intersection, generics, utility types, custom type guards, structural typing, advanced types, declaration files, enum dan type-safe architecture. Bukti lanjutan kontrak API dan komponen yang diuji. [R28](research/REFERENSI.md#r28), [R74](research/REFERENSI.md#r74), [R76](research/REFERENSI.md#r76). |
| SQL | M13 setelah objek, model relasional dan dasar HTTP, sebelum ORM | **Teruji pada fixture.** [Modul 14](../14-database-engineering/00-panduan.md) menjalankan SQL, rencana query, retensi dan ORM pada PGlite. Tipe, DDL/DML/DQL/DCL/TCL, query expressions, joins, aggregation, subquery, CTE, window functions, transaksi, constraint, indeks, query execution dan plan, optimasi, data modeling, lifecycle, keamanan, storage growth dan skala. Bukti C adalah skrip SQL terisolasi, tes transaksi dan izin, rencana eksekusi, ukuran tabel serta uji restore PostgreSQL. [R55](research/REFERENSI.md#r55), [R31](research/REFERENSI.md#r31), [R32](research/REFERENSI.md#r32). |
| Rust | M20 setelah program kecil mandiri, algoritma dan OS | **Teruji pada fixture.** [Modul 23](../23-rust-engineering/00-panduan.md) dan [24](../24-systems-programming/00-panduan.md) punya compiler, tes, kontrak dan bukti sistem. Sintaks, variabel dan mutability, tipe, expression/statement, fungsi dan alur, ownership, borrowing, reference, lifetime, struct, enum, pattern matching, Option/Result, trait, generics, koleksi, iterator, closure, modul, crate, smart pointer, manajemen memori, concurrency/paralelisme, async, macro, unsafe, FFI, diagnostic, tes, performa, memory safety dan keamanan. Bukti berupa CLI lulus cargo test, rekaman compiler diagnostics pembelajaran dan perbandingan biaya memori. [R37](research/REFERENSI.md#r37), [R56](research/REFERENSI.md#r56), [R57](research/REFERENSI.md#r57). |
| Bash dan shell | M15 setelah path, terminal, fungsi dan error | **Lab awal.** [21.01](../21-infrastruktur-dan-networking/01-argumen-shell/TEORI.md) menguji kutip, ekspansi, argumen, built-in, redirect, path, stdout/stderr dan exit status. Lanjutan [21.02](../21-infrastruktur-dan-networking/02-proses-dan-izin/TEORI.md) melatih pipe, subshell, izin, environment dan failure propagation. Bukti penerapan dalam deployment D. [R52](research/REFERENSI.md#r52). |
| JSON | M04 setelah object dan array | **Lab awal.** [05.02](../05-javascript-lanjutan/02-json/TEORI.md) dan [05.03](../05-javascript-lanjutan/03-penanganan-error/TEORI.md) menguji grammar, parser, tipe nilai, konversi JSON dan validasi kontrak di [CLI](../06-struktur-data-dan-big-o/proyek-cli-persediaan/README.md). Schema, interoperabilitas angka dan ukuran payload ditinjau kembali pada API. [R47](research/REFERENSI.md#r47). |
| YAML | M21 setelah JSON, Bash dan dasar konfigurasi | **Lab awal.** [Konfigurasi YAML](../22-devops-dan-cloud/01-konfigurasi-yaml/TEORI.md) menguji bentuk, sifat schema, tipe dan indentasi. Backlog pipeline platform aktual, versi parser dan kebijakan rahasia; bukti proyek D. [R51](research/REFERENSI.md#r51), [R82](research/REFERENSI.md#r82). |
| Markdown | M00 untuk jurnal, M24 untuk dokumentasi | **Praktik manual.** [Catatan Markdown](../01-orientasi/markdown-jurnal.md) memeriksa heading, list, kode, tautan relatif, dan preview. Bukti berupa jurnal dan README proyek dengan instruksi yang bisa diulang. [R53](research/REFERENSI.md#r53). |
| PHP, Python, Go | Pilihan M25 setelah fondasi, satu bahasa sesuai kebutuhan | **Teruji pada lab.** [Modul 27](../27-spesialisasi-tambahan/00-panduan.md) menjalankan ketiganya. PHP untuk backend dan Laravel dengan tipe, function, namespace, OOP dan error. Python untuk tooling dan AI dengan collections, indentasi, modules, file, exception dan environment. Go untuk layanan dan tooling dengan module, struct/interface, error, goroutine dan channel. Bukti terencana mengulang satu spesifikasi CLI/HTTP, menguji kesejajaran kontrak, dan mencatat biaya toolchain. [R67](research/REFERENSI.md#r67), [R68](research/REFERENSI.md#r68), [R69](research/REFERENSI.md#r69). |

### Paradigma dan mekanisme

Pendekatan procedural mengelompokkan langkah dan dicoba pada [fungsi dasar](../03-javascript-dasar/09-fungsi/TEORI.md). Gaya imperative mengatur langkah dan mutasi. Gaya declarative menyatakan hasil atau aturan, misalnya CSS, SQL dan pemilihan data array. Gaya functional membangun transformasi yang bisa dikomposisi dan dibandingkan dengan loop pada [05.07](../05-javascript-lanjutan/07-pilih-dan-petakan/TEORI.md). Pemodelan object-oriented dengan prototype, class, dan encapsulation dipraktikkan pada [05.09](../05-javascript-lanjutan/09-class-dan-prototipe/TEORI.md). Gaya event-driven dimulai pada [submit DOM](../10-javascript-browser/01-formulir-stok/TEORI.md). Asynchronous dipraktikkan pada [05.05–05.06](../05-javascript-lanjutan/05-promise-dan-await/TEORI.md). Concurrent dan parallel dibedakan saat mempelajari proses, thread Rust, scheduler, dan kerja CPU/I/O di M15/M20.

Urutan mekanisme bahasa diawali parsing dan token di 03.01/03.12. AST, pembentukan struktur dari parser, dan compilation/interpretation ditinjau pada JavaScript menengah, TypeScript dan Rust. Call stack, jangkauan data, heap/GC, ownership/borrowing, event loop dan task dianalisis setelah prasyarat masing-masing. Bagian profesional melatih penamaan, dokumentasi, modul, formatting/linting, tes, dependensi, keamanan, performa dan maintainability ketika kode cukup besar untuk memberi konteks keputusan.

### Framework dan library dalam alur utama

Untuk setiap baris ikuti [standar materi framework](templates/FRAMEWORK.md). Bukti saat membangun lab mencakup perbandingan cara dasar dan cara memakai alat dengan kontrak sama, versi setup yang teruji, alur request/task/render, tes, diagnosis dan alasan menambah dependensi.

| Alat dan kategori | Fondasi dan titik masuk | Eksperimen, pengujian, proyek |
| --- | --- | --- |
| React · library UI | M11 setelah DOM, fungsi, JS events, dan TypeScript | **Teruji.** [Komponen dan tes](../12-frontend-engineering/01-reaktivitas/TEORI.md) punya build dan test DOM simulasi. Pindahkan [formulir bawaan](../10-javascript-browser/01-formulir-stok/TEORI.md) ke komponen, bandingkan mutasi DOM dengan props/state/render, uji update, keyboard, kebergantungan effect dan rerender. Proyek katalog dan B. [R29](research/REFERENSI.md#r29). |
| Next.js · framework web React | M11 setelah React, HTTP dan routing | **Teruji.** [Lab Next](../12-frontend-engineering/04-next/TEORI.md) punya build dan smoke HTTP produksi. Pindahkan katalog React ke route Next, telusuri batas server/client, cache, loading/error, build dan deployment. Uji kesetaraan respons, otorisasi boundary dan rendering. [R40](research/REFERENSI.md#r40). |
| Tailwind CSS · framework utility CSS | M09–M11 setelah CSS | **Teruji pada build.** [Lab kualitas frontend](../12-frontend-engineering/03-kualitas-frontend/TEORI.md) punya latihan utility dan build. Replikasi satu bagian stylesheet proyek menggunakan utilities, bandingkan pipeline build, aturan cascade, aksesibilitas, ukuran hasil dan biaya markup. [R58](research/REFERENSI.md#r58). |
| Express · framework Node.js | M12 setelah modul, Promise, error dan HTTP bawaan | **Lab awal.** [HTTP dan Express](../13-backend-engineering/01-http-dan-express/TEORI.md) menjalankan kontrak status yang sama, menjelaskan routing/middleware dan diagnosis urutan handler. Lanjutan M12 pada auth, body, error handler, API integration dan deployment. [R30](research/REFERENSI.md#r30), [R79](research/REFERENSI.md#r79), [R83](research/REFERENSI.md#r83). |
| NestJS · framework Node.js | M12 setelah HTTP/Express, modular design, DI dan TypeScript | **Teruji.** [Lab protokol dan Nest](../13-backend-engineering/05-protokol-dan-nest/TEORI.md) punya contoh provider dan tes. Bandingkan modul, controller/provider, DTO, pipe, guard dan bootstrap terhadap Express langsung. Uji lifecycle, penggantian provider dan request invalid. [R41](research/REFERENSI.md#r41). |
| Prisma · ORM | M13 setelah PostgreSQL, SQL, migrasi dan transaksi | **Teruji pada fixture.** [Lab ORM](../14-database-engineering/05-orm/TEORI.md) menjalankan Prisma pada PGlite Socket. Ganti query SQL berparameter dengan client, periksa schema/migration dan SQL aktual. Uji transaksi, relasi, data batas, round-trip, serta N+1. Proyek B/C. [R60](research/REFERENSI.md#r60). |
| Drizzle · ORM dan query builder | M13 setelah kontrak query PostgreSQL yang sama | **Teruji pada fixture.** [Lab ORM](../14-database-engineering/05-orm/TEORI.md) juga membandingkan Drizzle dengan SQL. Bandingkan ekspresi query bertipe, migrasi, mapping hasil, transaction lifecycle, dan overhead operasional terhadap SQL dan Prisma. [R59](research/REFERENSI.md#r59). |
| Tokio · runtime asinkron Rust | M20 setelah ownership, thread, async Rust dan Future | **Teruji.** [Servis Rust](../23-rust-engineering/05-async-dan-layanan/TEORI.md) memakai runtime dan kontrak async. Ganti I/O blokir dengan async, jelaskan scheduler/task/channel, cancellation dan shutdown. Tes timeout dan task; ukur beban. [R61](research/REFERENSI.md#r61). |
| Axum · framework web Rust | M20 setelah jaringan/HTTP, ownership dan Tokio | **Teruji.** [Tes Axum](../23-rust-engineering/servis/tests/http.rs) menunjukkan parsing, status dan body limit. Pindahkan kontrak HTTP, telusuri router, extractor, state dan error response; uji payload, akses dan graceful shutdown. [R62](research/REFERENSI.md#r62). |
| SQLx · library SQL asinkron Rust | M20 setelah SQL/parameter, PostgreSQL, Result dan Tokio | **Teruji pada fixture.** [Adapter SQLx](../23-rust-engineering/servis/src/postgres.rs) punya tes rollback pada PGlite Socket. Bandingkan query psql dengan query berparameter melalui pool, transaksi dan migrasi. Uji pool, kegagalan dan rollback dengan database lokal. [R63](research/REFERENSI.md#r63). |
| Serde · framework serialisasi Rust | M20 setelah struct, enum, traits dan JSON | **Teruji.** [Servis Rust](../23-rust-engineering/servis/src/lib.rs) menguji bentuk input dan hasil JSON. Bandingkan penanganan struktur tanpa dan dengan derive, fitur format, schema dan diagnostic input; uji round-trip dan error. [R64](research/REFERENSI.md#r64). |
| Vue · framework UI pilihan | M25 setelah DOM, reaktivitas dasar dan JS/TS | **Teruji pada SSR.** [Tes Vue](../27-spesialisasi-tambahan/lab/web/vue.test.mjs) memeriksa reaktivitas dan escaping. Bandingkan template, komponen, lifecycle dan event dengan contoh DOM. Uji perubahan state serta bentuk API komponen. [R65](research/REFERENSI.md#r65). |
| Laravel · framework web PHP pilihan | M25 setelah PHP, HTTP, SQL dan modul backend | [Router Laravel](../27-spesialisasi-tambahan/lab/php/uji.php) menguji routing JSON dan 404. [Lab Laravel PHP](../27-spesialisasi-tambahan/07-laravel-php/TEORI.md) menambah controller, validasi request, migrasi, dan Eloquent melalui SQLite. [R66](research/REFERENSI.md#r66), [R67](research/REFERENSI.md#r67). |
| Goravel · framework Go terinspirasi Laravel | M25 setelah Go dasar dan HTTP | [Lab Goravel](../27-spesialisasi-tambahan/08-goravel/TEORI.md) menggunakan service provider, driver Gin, dan tes status serta badan respons. [R98](research/REFERENSI.md#r98). |
| Rustavel · toolkit Rust eksperimental terinspirasi Laravel | M25 setelah async Rust dan Axum | [Lab Rustavel](../27-spesialisasi-tambahan/09-rustavel/TEORI.md) menggunakan kelompok rute, parameter dan tes kontrak lewat router Axum. [R99](research/REFERENSI.md#r99). |

### Alat pendukung dan spesialisasi

| Kategori | Teknologi yang dipetakan | Penerapan dan artefak |
| --- | --- | --- |
| Host, runtime, database | Browser/DOM, Node.js, V8, PostgreSQL, Redis, MongoDB | **Sebagian.** [DOM](../10-javascript-browser/01-formulir-stok/TEORI.md), [05.06](../05-javascript-lanjutan/06-antrean-eksekusi/TEORI.md), dan [node:http](../13-backend-engineering/01-http-dan-express/TEORI.md) punya bukti awal. Skema, query, cache, dokumen, backup dan restore di M13/M18. |
| Alat editor, build dan paket | VS Code/Debugger, npm, TypeScript compiler, Vite, rustup/Cargo, Composer dan virtual environments | **Sebagian.** Lab memakai Node bawaan, konfigurasi VS Code, lockfile terisolasi dan tsc strict. Vite dan paket khusus menunggu implementasi pada M11, M20 dan M25. |
| Library pendukung UI dan QA | React Router, TanStack Query, Zustand, Testing Library, Vitest, Jest, Playwright; Node.js test runner | **Sebagian.** Node test runner dipakai pada latihan dan API. Lab M11/M16 akan membandingkan router, data server dan state lokal, menguji komponen, kontrak API, regresi browser dan aksesibilitas. |
| Versi, CI, cloud dan infrastruktur | Git, GitHub, GitHub Actions, Linux process/shell, Docker/Compose, Kubernetes, Terraform | **Sebagian.** Bash/YAML awal tersedia; Git dan CI/CD menunggu tugas M08/M21. Buktikan proses dan server sebelum container, container dan deploy sederhana sebelum Kubernetes, dan keuntungan IaC sebelum provisioning. |
| Protokol, format dan integrasi | DNS/TLS/HTTP, REST/OpenAPI, WebSocket, GraphQL, React Native, SDK model dan RAG | **Sebagian.** Lab HTTP menguji metode, status dan respons. Perlu praktikum koneksi realtime/kontrak, alternatif mobile, integrasi model, retrieval, evaluasi dan pengamanan izin pada M12, M15, M22 dan M25. |

### Pemeriksaan cakupan eksternal

Roadmap.sh digunakan untuk cek silang kategori JavaScript, frontend, backend, dan Rust pada halaman yang dapat dibaca. Pembagian di sini mencakup lingkungan eksekusi, browser, HTTP/API, data dan workflow. Detail diagram Rust pada halaman roadmap tidak terbaca sebagai teks; verifikasi cakupan bahasa Rust mengacu pada dokumentasi resmi. Gunakan standar asli untuk menjawab pertanyaan sintaks dan semantik, serta dokumentasi versi lab untuk API. [R70](research/REFERENSI.md#r70), [R71](research/REFERENSI.md#r71), [R72](research/REFERENSI.md#r72), [R73](research/REFERENSI.md#r73), [R37](research/REFERENSI.md#r37).

## Matriks penyempurnaan pedagogis dan engineering

Pemetaan lampiran 6 Desember 2026. **Teruji** berlaku pada lingkup pemeriksaan yang disebut. **Sebagian** berarti materi tersedia dengan celah konkret. Status lama tetap merekam kesiapan teknis sebelumnya. Kesiapan pedagogis memerlukan teori, praktik, diagnosis dan evaluasi, sedangkan penguasaan dapat dibuktikan oleh karya dan alasan pelajar.

| Bagian | Lokasi dan kriteria penerimaan | Status, bukti, dan celah |
| --- | --- | --- |
| 1 · Misi | [Spesifikasi](MASTER-SPECIFICATION.md#penyempurnaan-pedagogis-dan-engineering) mempertahankan Bahasa Indonesia, struktur, S1–S4, dan kerja pelajar. | Teruji pada perubahan ini. Pendalaman sesi lain berlanjut sesuai urutan. |
| 2 · Riset | [Catatan sumber](research/REFERENSI.md#riset-penyempurnaan-pedagogis) memuat sembilan sumber, edisi, akses, penerapan, dan batas. | Teruji berdasarkan halaman atau salinan yang teramati. Dokumentasi teknis diperiksa lagi saat tiap bab diubah. |
| 3 · Teori | [JavaScript dasar](../03-javascript-dasar/00-panduan.md), [logika](../04-logika-dan-problem-solving/00-panduan.md), [HTML](../08-html/00-panduan.md) dan [CSS](../09-css/00-panduan.md) memuat model mental, sintaks, jejak, diagnosis dan batas pemakaian. | Pendalaman tersedia pada sesi yang diperbarui dan contoh inti diperiksa. Lanjutkan audit kedalaman pada sesi lain. |
| 4 · Bahasa | [Daftar bahasa](#penguasaan-bahasa-dan-teknologi) mempertahankan HTML, CSS, JS, TS, SQL, Rust, Bash, JSON, YAML, Markdown, PHP, Python, dan Go. HTML dan CSS kini menjelaskan bentuk, semantik, hubungan runtime dan diagnosis. | Sebagian. Audit kedalaman, ekosistem, tooling, dan praktik setiap bahasa yang tersisa. |
| 5 · Tutorial kecil | [03.03](../03-javascript-dasar/03-variabel/TEORI.md) memisahkan deklarasi, penugasan, penelusuran, dan diagnosis. [Workshop amortisasi](../06-struktur-data-dan-big-o/03-big-o/TEORI.md) melatih satu tujuan terukur. | Teruji pada patokan. Pecah sesi lain jika satu prosedur mencampur terlalu banyak tujuan. |
| 6 · Contoh | [Contoh stok](../03-javascript-dasar/03-variabel/01-contoh-stok.js) terhubung dengan algoritma, arti simbol, jejak, variasi, dan keluaran. | Teruji pada empat eksekusi bertahap dan tiga gejala debugging. |
| 7 · Learning by doing | [Teori](../03-javascript-dasar/03-variabel/TEORI.md) memuat Predict, Run, Investigate, Modify dan [praktikum](../03-javascript-dasar/03-variabel/PRAKTIKUM.md) memuat Make. | Teruji secara teknis. Ingatan aktif dan transfer masih perlu dibuktikan oleh pelajar. |
| 8 · Praktikum | [Rekap kursi](../03-javascript-dasar/03-variabel/PRAKTIKUM.md), [papan informasi](../02-komputer-dan-terminal/05-final-project.md), dan latihan 12 sesi JavaScript memuat kasus batas serta pemeriksaan karya pelajar. | Tes peka pada file absen, format atau hasil salah, dan kontrol benar. Audit praktikum lama yang masih singkat. |
| 9 · Framework | [Frontend](../12-frontend-engineering/00-panduan.md), [backend](../13-backend-engineering/00-panduan.md), dan [perbandingan ORM](../14-database-engineering/05-orm/TEORI.md) membandingkan konsep tanpa abstraksi, lifecycle, state, deploy, keamanan dan biaya. | Bukti build, browser, HTTP, protokol, dan native SQL tersedia. Perlu audit setiap framework lain sesuai [peta teknologi](TEKNOLOGI.md). |
| 10 · SDLC | [Studi kasus SDLC](../16-software-engineering/01-kebutuhan/SDLC.md) melacak planning, kelayakan, metode, kebutuhan, desain, implementasi, rilis, evaluasi, pemeliharaan dan penghentian. Terhubung ke Modul 18 dan 28. | Cakupan materi tersedia. Kontrak kutipan lulus dan mutasi batas tertangkap. Praktikum lengkap dijalankan pelajar dan bukti native dinilai per kegiatan. |
| 11 · Prinsip pemrograman | [Panduan prinsip](../16-software-engineering/02-refactoring/PRINSIP.md) memuat prinsip dari lampiran, bentuk kode awal dan setelah perubahan, kontrak, tes, trade-off, dan latihan per prinsip. | Proyek F dan [substitusi adapter](../16-software-engineering/02-refactoring/uji-kontrak-adapter.test.mjs) teruji. Siapkan perbandingan yang dapat dieksekusi pada prinsip lain sebelum menutup butir. |
| 12 · Clean Code | [Tahapan struktur](../16-software-engineering/02-refactoring/STRUKTUR-KODE.md) menghubungkan naming, efek, lint, dependensi, review, utang dan delapan tingkat struktur ke Proyek F. | Proyek F menguji regresi entry point. Tahap lanjutan dan keputusan transfer dilatih pada pekerjaan pelajar. |
| 13 · Pattern | [Bab pattern](../18-software-architecture/03-keputusan-desain/PATTERN.md) mencakup 16 pattern, pembanding langsung, implementasi, biaya dan kasus uji. | Port dan proyeksi teruji. Enam tes timeout, retry dan circuit breaker lulus. Tambah perbandingan yang bisa dijalankan untuk pattern lain yang baru berupa potongan dan rancangan. |
| 14 · Kualitas | [Atribut kualitas](../17-testing-dan-quality/03-kualitas-lintas-layer/ATRIBUT-KUALITAS.md) mendefinisikan 16 atribut, risiko, kriteria dan cara menguji pada layanan reservasi. | Bukti unit, integrasi dan Chromium tersedia pada fixture yang dirujuk. Atribut yang meminta pengamatan berbeda dinilai melalui praktikum. |
| 15 · Judgment | [Pilihan desain](../18-software-architecture/03-keputusan-desain/PILIHAN-DESAIN.md) memeriksa fungsi sampai Kubernetes melalui kebutuhan, biaya, alternatif, pembuktian dan operasi. | Latihan ADR dan regresi tersedia. Uji keputusan pada proyek sesuai workload fixture dan buktikan kondisi peninjauan. |
| 16 · Algoritma dan performa | [Big O](../06-struktur-data-dan-big-o/03-big-o/TEORI.md) dan [baseline](../20-performance-dan-scalability/01-baseline-dan-profil/TEORI.md) melatih operasi, waktu, ruang, amortisasi, profil, dan diagnosis bottleneck. | Benchmark membandingkan tiga ukuran. Audit transfer ke struktur lain dan jalur aplikasi, penyimpanan serta jaringan. |
| 17 · Basis data | [Diagnosis pertumbuhan](../14-database-engineering/04-pertumbuhan-dan-pemulihan/DIAGNOSIS-PERTUMBUHAN.md) mencakup ukuran, EXPLAIN, churn, kapasitas, kebijakan data dan pemulihan. | Fixture 50.000 baris, perubahan rencana dan dump/restore PostgreSQL 18.3 lulus. Evaluasi autovacuum jangka panjang dan latihan kerja pelajar tetap terbuka. |
| 18 · Infrastruktur | [Jalur koneksi](../21-infrastruktur-dan-networking/04-proxy-dan-pengelolaan/TEORI.md) dan [latihan rollback](../22-devops-dan-cloud/05-orkestrasi-dan-pemulihan/TEORI.md) menghubungkan OS, jaringan, deploy, observability dan pemulihan. | Compose dan Kubernetes lokal teruji. Workflow terkelola dan pekerjaan produksi pelajar tetap terbuka. |
| 19 · Bidang lanjutan | [Keamanan](../19-cybersecurity/00-panduan.md), [Rust](../23-rust-engineering/00-panduan.md), [AI](../25-ai-engineering/00-panduan.md), [AI Security](../26-ai-security/00-panduan.md), dan [karier](../29-persiapan-karier/00-panduan.md). | Sebagian. Cakupan dan lab defensif dipertahankan. Pendalaman per sesi masih perlu diaudit. |
| 20 · Proyek | [Proyek Modul 02](../02-komputer-dan-terminal/05-final-project.md), [seleksi buku](../04-logika-dan-problem-solving/05-final-project.md), [proyek HTML](../08-html/05-final-project.md), dan [capstone](../28-proyek-profesional/00-panduan.md) mempunyai kontrak, kasus, tahap dan evaluasi. | Starter default capstone teruji pada PostgreSQL native dan Chromium. Audit seluruh brief proyek lain terhadap prasyarat serta rubrik. |
| 21 · Evaluasi | [Validator](scripts/validasi.mjs), [pemeriksa JavaScript](../03-javascript-dasar/uji-latihan.mjs), [tes 03.03](../03-javascript-dasar/03-variabel/uji-mandiri.test.mjs) dan [tutor](../30-progres-belajar/TUTOR.md). | Lima belas sesi JS dasar dan logika teruji dengan kontrol lulus dan gagal. Modul lain tetap memerlukan audit relasi antara tes contoh dan karya mandiri. |
| 22 · Navigasi | [Pintu masuk](../00-MULAI-DI-SINI.md), [workspace](../Belajar.code-workspace), folder dan tautan urut lama. | Teruji secara struktural. Pertahankan `.js` awal dan perkenalkan sistem modul sesuai tahap. |
| 23 · Integrasi | [AGENTS](../AGENTS.md), spesifikasi, peta, matriks, template, status, dan checkpoint. | Teruji pada dokumen yang diubah. Isi setiap baris diperbarui ketika ada bukti tambahan. |
| 24 · Tahapan | [Audit](AUDIT.md), sesi patokan, perbaikan Modul 01 dan [checkpoint](NEXT-ACTION.md). | Teruji untuk tahap ini. Ikuti urutan dan kriteria pada checkpoint saat melanjutkan. |
| 25 · Definition of Done | [Spesifikasi](MASTER-SPECIFICATION.md#penyempurnaan-pedagogis-dan-engineering) dan evaluasi 03.03 memerlukan hasil, diagnosis, alasan, dan transfer. | Sebagian. Cakupan akademi menunggu verifikasi isi per sesi dan bukti runtime yang terbuka. |
