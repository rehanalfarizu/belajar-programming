# Peta kurikulum

Gunakan [Mulai di sini](../00-MULAI-DI-SINI.md) untuk memilih satu kegiatan. Peta ini menunjukkan dependensi dan pembangunan kurikulum. Bukti implementasi ada di [matriks cakupan](CAKUPAN.md) dan [status](BUILD-STATUS.md).


## Urutan modul

Nomor folder 01–29 pada [matriks cakupan](CAKUPAN.md#status-modul-menurut-folder) adalah satu urutan utama. ID M00–M25 mengelompokkan area kompetensi. Folder 30 menyimpan jurnal dan panduan tutor yang dipakai sejak awal.

Pelajar masuk melalui halaman awal dan mengikuti tautan **Langkah berikutnya**. Workspace mempertahankan rangkaian bahan belajar yang tersedia menurut urutan dan bukti teknis sebelumnya. Kesiapan pedagogis terbaru diperiksa melalui [gate A–H seluruh sesi](CAKUPAN.md#audit-kepatuhan-seluruh-sesi-ah); ketersediaan pada jalur belum meluluskan gate itu. Modul draf dipertahankan di lokasi aslinya. Panduan tiap modul memuat peran berkas, langkah kecil, praktik, proyek dan evaluasi. Pelajar membawa bukti evaluasi dari modul sebelumnya sebelum memulai modul baru.

Gunakan [03.03](../03-javascript-dasar/03-variabel/TEORI.md) untuk melihat urutan teori, tutorial kecil, jejak, dan praktikum mandiri. Penerapan pada modul lain dimulai dari kesenjangan terawal pada [matriks penyempurnaan](CAKUPAN.md#matriks-penyempurnaan-pedagogis-dan-engineering).

## Dependensi antarfase

Tabel ini mengelompokkan kompetensi. Tautan sesi mengikuti nomor folder sebagai urutan pelajar. Dalam urutan folder, infrastruktur dan DevOps 21–22 mendahului Rust dan systems 23–24.

| Fase | Urutan belajar dan syarat transisi | Status pembangunan |
| --- | --- | --- |
| 1 · Fondasi | Satu workspace, navigasi, aturan bahasa, tata cara bantuan dan progres. | Lihat status modul |
| 2 · Pemula | Orientasi dan program pertama → komputer dan terminal → JavaScript dasar → logika dan problem solving. | Lihat status modul |
| 3 · Computer science dan workflow | Ulangi computational thinking melalui struktur data → Big O → struktur kode → Git → OS, jaringan dan pengujian. Pengamatan OS dimulai di fase 2. | [DSA](../06-struktur-data-dan-big-o/00-panduan.md) dan [Git](../07-git-dan-github/00-panduan.md) tersedia. |
| 4 · Web dan frontend | HTML semantik → CSS → DOM/DevTools dan JavaScript menengah → TypeScript strict → React → komponen, aksesibilitas, browser test → Next.js. Tailwind setelah CSS; state global setelah kebutuhan terbukti. | [HTML](../08-html/00-panduan.md) sampai [frontend](../12-frontend-engineering/00-panduan.md) tersedia. |
| 5 · Backend dan database | Runtime/HTTP → REST → Express → autentikasi dan otorisasi → SQL/PostgreSQL → ORM → full-stack. Lanjutkan model data, panggilan query, pertumbuhan, retention, dan restore. NestJS setelah backend dasar. | [Backend](../13-backend-engineering/00-panduan.md) sampai [full-stack](../15-fullstack-engineering/00-panduan.md) tersedia. |
| 6 · Software engineering, keamanan, performa | Kebutuhan, batas modul dan quality engineering → desain sistem → kontrol defensif → baseline, profiling dan beban lokal → pengukuran database dan skala. Tinjau keamanan sejak latihan awal dan setiap integrasi. | [Rekayasa](../16-software-engineering/00-panduan.md) sampai [performa](../20-performance-dan-scalability/00-panduan.md) tersedia. |
| 7 · Rust dan sistem | Dasar bahasa → ownership/borrowing/lifetime → error dan tes → thread/async → layanan dan sistem → profiling. Periksa toolchain saat fase dimulai. | [Rust](../23-rust-engineering/00-panduan.md) dan [systems](../24-systems-programming/00-panduan.md) tersedia di luar jalur utama. |
| 8 · Infrastruktur, DevOps, cloud, produksi | OS/Linux → jaringan dan server → deploy lokal → Docker/Compose → CI/CD → cloud dan Terraform → monitoring, rollback, recovery dan perencanaan kapasitas. | [Infrastruktur](../21-infrastruktur-dan-networking/00-panduan.md) tersedia. [DevOps](../22-devops-dan-cloud/00-panduan.md) masih draf. |
| 9 · AI engineering | Model/API → keluaran terstruktur → retrieval dan RAG → tool terbatas → evaluasi, biaya dan latensi → keamanan integrasi AI. | [AI](../25-ai-engineering/00-panduan.md) dan [keamanan AI](../26-ai-security/00-panduan.md) tersedia di luar jalur utama. |
| 10 · Proyek dan karier | Bukti kompetensi → capstone → portofolio dan dokumentasi → technical interview, review, presentasi dan simulasi kerja. | [Capstone](../28-proyek-profesional/00-panduan.md) dan [karier](../29-persiapan-karier/00-panduan.md) tersedia di luar jalur utama. |

## Tautan kerja

[Jalur SDLC](../16-software-engineering/01-kebutuhan/SDLC.md) menghubungkan kelayakan, kebutuhan, desain dan pilihan proses dengan [desain sistem](../18-software-architecture/00-panduan.md) serta [operasi, serah terima, dan penghentian capstone](../28-proyek-profesional/03-operasi-dan-serah-terima/TEORI.md).

- [Cakupan topik, keluaran, dan pengujian](CAKUPAN.md).
- [Laboratorium tambahan A–F](PETA-PROYEK.md).
- [Rancangan capstone](rancangan-capstone.md).
- [Strategi teknologi dan perbandingan](TEKNOLOGI.md).
- [Spesialisasi Go, Laravel PHP, Goravel, dan Rustavel](../27-spesialisasi-tambahan/00-panduan.md).
- [Cakupan bahasa, format dan framework](CAKUPAN.md#penguasaan-bahasa-dan-teknologi).
- [Referensi cepat untuk praktik](../01-orientasi/referensi-bahasa.md).
- [Referensi primer dan kekuatan bukti](research/REFERENSI.md).

Target waktu pada sesi pemrograman adalah 20% teori, 10% membaca, 10% prediksi, 35% coding mandiri, 15% debugging dan pengujian, 10% refleksi. Gunakan target untuk mengatur praktik. Kompetensi dicatat melalui hasil dan penjelasan.

Penerapan tambahan mengikuti alur utama. Analisis Big O berangkat dari loop dan struktur data, dilatih lagi di CLI, database, backend, dan Rust. Struktur kode tumbuh dari kebutuhan tes dan perubahan fitur. Database berkembang setelah model dan SQL dipahami. Performanya dinilai dari baseline. Infrastruktur dimulai dengan sumber daya dan proses, berkembang ke jaringan dan server, lalu deployment dan operasi produksi.
