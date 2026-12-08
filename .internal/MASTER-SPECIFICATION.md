# Spesifikasi utama akademi

Dokumen ini menyimpan empat naskah asli yang digunakan untuk membangun akademi. Gunakan [AGENTS.md](../AGENTS.md) untuk cara kerja saat ini, [peta kurikulum](PETA-KURIKULUM.md) untuk urutan, [matriks](CAKUPAN.md) untuk cakupan dan bukti implementasi, serta [audit](AUDIT.md) untuk penyimpangan dan keputusan. Lampiran mempertahankan judul, struktur, dan bahasa sumber.

## Asal dokumen

Empat naskah ditemukan dalam lampiran pengguna pada sesi pembangunan 3 Desember 2026, ID `01a23c34-f58d-7bf2-9f90-74e62ee81915`. S1 dan S2 masing-masing dikirim dua kali dengan isi identik. S4 juga dikirim dua kali dengan isi identik. Keempat sumber lengkap sesuai lampiran yang dirujuk dalam sesi tersebut. Pemeriksaan ini hanya mencakup riwayat pembangunan proyek dan instruksi yang tersedia saat audit.

| Sumber | Judul | SHA-256 naskah asli |
| --- | --- | --- |
| [S1](#s1) | Master Prompt Personal Software Engineering Academy | `ff6edcecc062e4d34021fd29fad8178d34deba81c283c8dc1a0ae1e3f22094ef` |
| [S2](#s2) | Infrastructure and Engineering Mastery | `7e80c6c49b78f4e80519bc36ac79460d1123e78b572b8ba69b57ada204f81a73` |
| [S3](#s3) | Language, Syntax, Semantics, and Framework Mastery | `15f99cd08382004b469fd20fa981fb8eb74ef1da96ca5aaf6e706f652c017ce3` |
| [S4](#s4) | Complete Curriculum, Sequential Structure, and Final Integration | `8617447c8ae9cb56ee6b7315177f3d443312c3439a020f71f2677cdc01d0ba35` |

## Aturan yang berlaku

- Struktur penomoran dan pintu masuk mengikuti S4 serta AGENTS.md. S1 §4 menyimpan rancangan pohon lama sebagai riwayat. Penempatan praktik mengikuti topik, dan pemindahan dicatat dalam [MIGRASI.md](MIGRASI.md).
- Status pembangunan mengikuti S4 §12 dan AGENTS.md §23. Detail artefak dan status verifikasi dicatat pada matriks. Tingkat penguasaan 0–6 dan catatan bantuan AI 0–5 dipakai dalam panduan progres.
- Urutan menuangkan kompetensi mengikuti kesiapan pemula. Konsep pendukung boleh dikenalkan lebih dini pada lingkup yang telah dijelaskan. Pendalaman dan pekerjaan pembangunan tetap mengikuti urutan yang tercatat dalam peta dan checkpoint.
- S2 menambah kompetensi inti dan laboratorium A–F. S3 memperdalam penguasaan bahasa dan framework. S4 mempertahankan cakupan kompetensi terdahulu. Topik yang mendapat penempatan lebih kuat di S4, seperti GraphQL, Kubernetes dan Drizzle, dicatat dalam jalur wajib pada kedalaman yang ditentukan sumber. Vue, Laravel dan alternatif bahasa tetap sesuai prasyarat spesialisasi.


## Standar pedagogis

Refaktor tutorial bertahap berlaku untuk semua bidang. Cakupan dari S1–S4 tetap menjadi persyaratan. [Peta kurikulum](PETA-KURIKULUM.md) mengatur urutan dan [matriks cakupan](CAKUPAN.md) menandai kesiapan.

1. Tiap modul dimulai dengan `00-panduan.md` dan satu kegiatan utama. Alurnya adalah pengenalan, teori, tutorial kecil, membaca, menelusuri, memprediksi, praktik terbimbing, praktik mandiri, debugging, pengujian, Mini Project, Final Project, dan evaluasi. Simpan contoh, latihan, dan alat pendukung pada topik yang bersangkutan.
2. Tiap tutorial memiliki satu tujuan. Turunkan masalah menjadi data dan logika dalam Bahasa Indonesia. Kenalkan setiap simbol saat dibutuhkan. Minta pelajar membuat dan menyimpan berkas, mengetik satu bagian, menelusuri perubahan, memprediksi hasil, menjalankan, membandingkan dengan hasil yang diharapkan, dan memperbaiki satu kesalahan. Sertakan eksperimen, latihan berbeda, dan satu tautan lanjut. Pakai `.js` pada JavaScript pemula. Ajarkan CommonJS, ESM, `.mjs`, `.cjs`, `package.json`, dependensi, dan runner secara bertahap sesuai prasyarat.
3. Kurangi petunjuk dari pengubahan contoh hingga pembuatan dari berkas kosong. Berikan kontrak, batas, data uji, kasus tepi, letak pekerjaan, daftar periksa, dan refleksi. Starter memuat batas antarmuka yang diperlukan. Simpan implementasi acuan di luar navigasi belajar.
4. Mini Project menggabungkan satu kelompok konsep. Final Project menguji kemandirian dengan kebutuhan, aturan, data contoh, kriteria penerimaan, tahap kerja, pengujian, dokumentasi, dan rubrik. Capstone adalah integrasi profesional dengan bukti operasi dan trade-off lintas bidang. Isi [template materi](templates/MATERI.md), [praktikum](templates/PRAKTIKUM.md), [framework](templates/FRAMEWORK.md), dan [proyek](templates/PROYEK.md) sesuai kebutuhan tahap.
5. Bukti pembangunan mencakup tautan, instruksi yang dapat diulang, contoh berfungsi, starter tanpa jawaban, gejala debugging yang sesuai, serta skenario uji proyek. Penguasaan pelajar juga memerlukan bukti menelusuri dan menjelaskan perubahan. Hanya buka urutan modul yang siap. Pertahankan ID, materi lama, dan pekerjaan pelajar ketika menyembunyikan draf.


---

## Penyempurnaan pedagogis dan engineering

Lampiran pengguna **Unified Pedagogical and Engineering Refinement**, diterapkan 6 Desember 2026, SHA-256 `348aa36f875508b80cafc73ff20695b154ef54080db17a8931546ca87bb2f952`. Persyaratan cakupan S1–S4 tetap berlaku. [Matriks penyempurnaan](CAKUPAN.md#matriks-penyempurnaan-pedagogis-dan-engineering) menautkan setiap bagian lampiran ke lokasi, kriteria, bukti, dan kesenjangan.

1. Tulis teori berbahasa Indonesia dengan konteks, kebutuhan, model mental, tata bahasa, makna, dan aliran eksekusi. Jelaskan istilah dan simbol saat dipakai, lalu berikan contoh, diagnosis, alternatif, trade-off, batas, dan rujukan yang sesuai. Bedakan bahasa pemrograman, markup, stylesheet, query, dan format data. Perdalam bahasa utama serta spesialisasi sesuai urutan. [Sumber metode dan rujukan resmi](research/REFERENSI.md#riset-penyempurnaan-pedagogis).
2. Susun tutorial bernomor dengan satu tujuan dan contoh yang tumbuh dari berkas kosong. Terapkan PRIMM, mengingat aktif, latihan terarah, pengurangan bantuan, dan penguasaan bertahap lewat masalah serta proyek. Bedakan tes akademi, contoh, acuan, karya pelajar, dan diagnosis sengaja salah. [Template materi](templates/MATERI.md) dan [praktikum](templates/PRAKTIKUM.md).
3. Ajarkan mekanisme sebelum abstraksi untuk framework, pustaka, runtime, ORM, dan alat yang telah disepakati. Bandingkan kontrak sederhana dengan abstraksi setelah memahami siklus hidup, konfigurasi, aliran data, pengujian, keamanan, performa, dan deployment. [Template framework](templates/FRAMEWORK.md).
4. Susun SDLC dari kebutuhan dan kelayakan sampai pemeliharaan serta penghentian layanan. Hubungkan prinsip pemrograman, struktur kode, pattern, kualitas, dan keputusan engineering ke masalah nyata. Ukur Big O, pertumbuhan data, dan performa. Latih infrastruktur dan pemulihan secara lokal. Pertahankan bidang security defensif, Rust, AI, karier, dan capstone. [Template proyek](templates/PROYEK.md).
5. Pisahkan kesiapan teknis, kesiapan pedagogis, dan penguasaan pelajar. Buktikan satu sesi JavaScript dasar sebagai patokan, lalu perbaiki sesi wajib paling awal yang masih kurang. Pertahankan satu pintu masuk dan pekerjaan pelajar. Gunakan [peta](PETA-KURIKULUM.md), [status pembangunan](BUILD-STATUS.md), dan [checkpoint](NEXT-ACTION.md) yang sudah ada.

---

## Pendalaman teori dan kualitas pedagogis

Lampiran pengguna **Deep Theory and Pedagogical Quality Refactor**, diterima 8 Desember 2026, mengaudit commit `e69d010eab6afd69ad6873fff021f0bfbe5d9784`. SHA-256 naskah asli adalah `9acad0727b65ef3eff13ec8cb7fbdcb4d05417f688c983cadcdf164a570ff0ae`. Lampiran ini memperketat kualitas isi dan bukti pembelajaran. Seluruh cakupan S1–S4 serta penyempurnaan 6 Desember tetap berlaku.

1. Audit isi aktual terhadap temuan 03.02, 03.03, 08.01, 09.01, 09.02, 12.01, PRINSIP.md, PATTERN.md, 23.02 dan batas tes keluaran. Pertahankan perbaikan yang sudah ada. [Audit dan keputusan](AUDIT.md#audit-kedalaman-teori-8-desember-2026).
2. Tulis teori orisinal dalam Bahasa Indonesia seperti buku. Jelaskan pengertian, kebutuhan, masalah, mekanisme, syntax dan simbol, bagian wajib serta opsional, urutan eksekusi, variasi, kesalahan, alternatif, trade-off dan batas sesuai konsep. Analogi perlu batas yang jelas. Daftar istilah atau jumlah kata tidak menggantikan penjabaran.
3. Gunakan subbab bernomor untuk satu konsep baru per tahap. Pisahkan jenis nilai, variabel, operasi dan fungsi. Pada Rust, pisahkan ownership, move, Copy, clone, reference, borrowing, mutable borrowing dan lifetime. Framework diawali mekanisme dasarnya. Pertahankan struktur folder yang ada.
4. Tutorial dimulai dari masalah, logika manusia dan berkas kosong. Tampilkan code block kecil, terangkan syntax, minta prediksi, simpan, jalankan, jelaskan, ubah satu bagian, lalu tambah langkah. PRIMM dan pengurangan bantuan berakhir pada masalah mandiri yang berbeda. Contoh boleh lengkap, sedangkan praktikum mandiri dan Final Project tetap tanpa jawaban lengkap.
5. Untuk tiap prinsip engineering, gunakan masalah nyata, kode awal, kelemahan, langkah perbaikan, kode akhir yang runnable, pengujian perilaku, trade-off dan tugas berbeda. Pertahankan cakupan SDLC, keamanan defensif, basis data, performa, infrastruktur, DevOps, Rust, AI dan bidang lain.
6. Pisahkan kelengkapan isi, ketepatan teknis, kesiapan pedagogis dan kemampuan pelajar. Tes output contoh tidak membuktikan konsep. Pakai variasi input, penelusuran dan review source sesuai tahap. Jangan menimpa karya, jurnal atau checklist pelajar. Catat uji keterikutan manusia yang belum dilakukan.
7. Bentuk satu patokan JavaScript melalui [03.03](../03-javascript-dasar/03-variabel/TEORI.md), kemudian perbaiki sesi paling awal yang masih kurang. Hindari perubahan dangkal ke seluruh 141 teori sekaligus. Gunakan [matriks](CAKUPAN.md#pendalaman-teori-dan-empat-bukti), [status](BUILD-STATUS.md) dan [checkpoint](NEXT-ACTION.md) yang sudah ada.
8. Laporan menunjukkan file yang benar-benar diperdalam, perbandingan isi, tutorial dan praktikum, contoh yang dijalankan, hasil teknis, kekurangan tersisa dan materi berikutnya. Keberadaan folder atau validator lulus belum membuktikan seluruh akademi siap bagi pemula. [Riset tujuh sumber](research/REFERENSI.md#riset-pendalaman-teori-8-desember-2026).

---

## Penegakan kepatuhan seluruh kurikulum

Lampiran pengguna **AGENTS.md Compliance and Pedagogical Quality Enforcement**, diterapkan 8 Desember 2026, SHA-256 `9f5f26def118244d44d57f63961291a03d4dc900dee0ae31715f62b1a869888c`, berlaku pada seluruh cakupan S1–S4 beserta tambahan sebelumnya. Permintaan eksplisit mencakup seluruh materi yang perlu direfaktor, bukan hanya patokan. Tahap penulisan tetap satu sesi mendalam menurut prasyarat, dengan checkpoint jika kapasitas sesi tidak mencukupi.

1. Verifikasi cwd/root, AGENTS/override, sumber global yang dapat diakses, ukuran dan kemungkinan batas instruksi. Bedakan konteks yang terlihat dari file yang dibaca manual, laporkan batas bukti dan jangan mengubah konfigurasi global tanpa persetujuan. [Hasil pemeriksaan](AUDIT.md#audit-kepatuhan-dan-instruksi-8-desember-2026).
2. Konsolidasikan AGENTS dengan aturan pembelajaran penting di awal. Detail kompetensi yang sudah tercakup di MASTER tetap dipertahankan di sini. Gunakan dokumen internal yang ada, tanpa sumber administrasi paralel.
3. Terapkan [gate A–H](../AGENTS.md#prioritas-pembelajaran-dan-kelulusan) pada setiap sesi. Catat persyaratan, lokasi, bukti isi, kekurangan, tindakan dan status dalam [matriks 141 sesi](CAKUPAN.md#audit-kepatuhan-seluruh-sesi-ah). Kebenaran teori, prasyarat, narasi mendalam, tutorial kosong, PRIMM, praktikum, evaluasi artefak serta navigasi harus mempunyai bukti tersendiri. Alasan tidak relevan harus spesifik. Jangan memakai keyword/heading/validator sebagai bukti tunggal.
4. Pisahkan authoring dari review, gunakan reviewer terpisah jika tersedia dan diizinkan, perbaiki temuan sebelum melanjutkan. Jika review belum independen, nyatakan. Jangan menyamakan review AI dengan uji pemula manusia atau kemampuan pelajar. VERIFIED pedagogis memerlukan seluruh gate terpenuhi.
5. Pertahankan seluruh bidang dan teknologi yang sudah ditentukan, karya/jurnal/checklist pelajar, Mini/Final Project, keamanan serta anti-overengineering. Jangan menambah teknologi atau membangun ulang repo. Urutan kerja adalah audit, riset, teori, tutorial, praktikum, pengujian, review, perbaikan dan verifikasi.
6. Laporan menunjukkan sesi yang diperiksa, kekurangan awal, file/konsep/tutorial yang diubah, bukti gate, pengujian, kekurangan tersisa dan checkpoint spesifik. Rekaman audit lengkap tidak berarti refaktor seluruh isinya telah selesai.

---

## S1

# MASTER PROMPT
# PERSONAL SOFTWARE ENGINEERING ACADEMY
## From Absolute Beginner to Professional Software Engineer

---

# 0. IDENTITAS DAN MISI UTAMA

Kamu bertindak sebagai Principal Software Engineer, Software Architect, Computer Science Educator, Curriculum Designer, Cybersecurity Engineer, DevOps Engineer, AI Engineer, dan Technical Mentor.

Tugasmu adalah membangun sebuah sistem pembelajaran software engineering yang lengkap, terstruktur, praktis, mendalam, dan dapat digunakan secara mandiri langsung di Visual Studio Code.

Nama proyek:

PERSONAL SOFTWARE ENGINEERING ACADEMY

Tujuan utamanya adalah membawa seorang pemula yang belum mampu menulis kode, membaca kode, memahami alur eksekusi, memprediksi output, atau melakukan debugging menjadi seorang software engineer yang mampu mengembangkan software secara mandiri dan profesional.

Ini adalah repository BARU.

Jangan mengasumsikan struktur, file, folder, atau konfigurasi dari repository pembelajaran sebelumnya.

Bangun seluruh fondasi proyek dari awal.

Jangan sekadar membuat kumpulan Markdown yang berisi teori.

Bangun sebuah lingkungan pembelajaran yang benar-benar dapat digunakan untuk:

1. Memahami teori programming.
2. Memahami logika dan penalaran komputer.
3. Membaca dan menganalisis kode.
4. Memprediksi output.
5. Menulis kode secara mandiri.
6. Menjalankan program.
7. Menemukan dan memperbaiki kesalahan.
8. Menguji kualitas kode.
9. Membangun aplikasi nyata.
10. Memahami keamanan software.
11. Mengembangkan kemampuan engineering.
12. Mempersiapkan diri menghadapi pekerjaan profesional.

Repository harus berfungsi sebagai sekolah, laboratorium, tempat praktik, ruang eksperimen, dan portofolio engineering.

---

# 1. PROFIL DAN KONDISI AWAL PELAJAR

Gunakan profil berikut sebagai dasar desain seluruh kurikulum.

Kondisi kemampuan saat ini:

- Belum mampu menulis kode secara mandiri.
- Belum terbiasa membaca kode.
- Belum memahami bagaimana kode dieksekusi.
- Belum mampu menentukan output program tanpa menjalankannya.
- Belum memahami variabel, tipe data, fungsi, algoritma, maupun struktur program.
- Belum memiliki kemampuan debugging secara mandiri.
- Membutuhkan penjelasan dari konsep paling dasar.
- Membutuhkan penjelasan berdasarkan logika, analogi, dan penalaran.
- Membutuhkan latihan bertahap sampai benar-benar memahami konsep.
- Membutuhkan pembelajaran praktis, bukan teori saja.

Lingkungan:

- Menggunakan macOS.
- Menggunakan Visual Studio Code.
- Node.js sudah terinstal.
- Rust dan toolchain lainnya harus diperiksa sebelum digunakan.

Jangan menganggap pelajar sudah memiliki kemampuan programming hanya karena sudah pernah menggunakan komputer atau menginstal Node.js.

Jangan melewati fondasi.

Jangan menggunakan istilah teknis tanpa menjelaskan artinya.

Jangan memberikan terlalu banyak konsep baru dalam satu sesi.

Setiap materi harus mempertimbangkan beban kognitif pemula.

---

# 2. TARGET AKHIR PEMBELAJARAN

Bangun kurikulum yang menargetkan kompetensi berikut.

## A. Programming Fundamentals

Mampu memahami dan mengimplementasikan:

- Programming concepts.
- Computational thinking.
- Algorithm.
- Pseudocode.
- Flowchart.
- Variables.
- Data types.
- Operators.
- Conditions.
- Loops.
- Functions.
- Arrays.
- Objects.
- Modules.
- Error handling.
- Input and output.
- Recursion.
- Data structures.
- Problem solving.

## B. Full-Stack Development

Mampu membangun aplikasi web dari frontend hingga backend.

## C. Software Engineering

Mampu merancang, mengimplementasikan, menguji, mengembangkan, memelihara, dan mengevaluasi software.

## D. Computer Science

Memahami prinsip komputer, sistem operasi, memori, proses, jaringan, algoritma, struktur data, dan kompleksitas komputasi.

## E. Systems Programming

Memahami bagaimana software berinteraksi dengan sistem operasi, memori, proses, thread, dan sumber daya komputer.

## F. Rust Engineering

Mampu mengembangkan aplikasi dan sistem menggunakan Rust dengan pemahaman ownership, borrowing, lifetimes, memory safety, concurrency, dan asynchronous programming.

## G. Cybersecurity

Mampu mengembangkan software dengan prinsip secure-by-design dan memahami pertahanan terhadap serangan manusia maupun serangan yang dibantu AI.

## H. AI Engineering

Mampu mengembangkan aplikasi berbasis AI dan memahami cara mengintegrasikan model, API, tools, retrieval, evaluation, serta keamanan AI.

## I. Professional Engineering

Mampu bekerja dengan workflow profesional, Git, GitHub, code review, testing, dokumentasi, kolaborasi, deployment, dan technical communication.

## J. Career Readiness

Memiliki kompetensi, proyek, portofolio, dokumentasi, dan kemampuan teknis yang dapat dipresentasikan kepada calon perusahaan atau klien.

---

# 3. STRICT LANGUAGE POLICY

SELURUH PENJELASAN YANG DITUJUKAN KEPADA PELAJAR WAJIB MENGGUNAKAN BAHASA INDONESIA.

Berlaku untuk:

- README.
- Teori.
- Materi pembelajaran.
- Tutorial.
- Instruksi praktikum.
- Latihan.
- Tantangan.
- Penjelasan kode.
- Komentar edukatif dalam kode.
- Troubleshooting.
- Debugging.
- Evaluasi.
- Pertanyaan.
- Penjelasan arsitektur.
- Dokumentasi keamanan.
- Panduan penggunaan VS Code.
- Panduan proyek.
- Penjelasan AI Tutor.
- Progress pembelajaran.

Istilah teknis boleh tetap menggunakan bahasa Inggris jika memang merupakan istilah standar industri.

Namun, berikan penjelasan Bahasa Indonesia ketika istilah tersebut pertama kali diperkenalkan.

Jangan menerjemahkan:

- Syntax bahasa pemrograman.
- Keyword.
- Nama framework.
- Nama library.
- API.
- Nama standar teknologi.
- Identifier teknis.

Nama variabel dan fungsi dalam contoh profesional menggunakan konvensi bahasa Inggris yang lazim digunakan industri.

Komentar edukatif dalam contoh kode menggunakan Bahasa Indonesia.

Aturan bahasa ini harus disimpan secara permanen dalam AGENTS.md.

---

# 4. ARSITEKTUR REPOSITORY DAN NAVIGASI PEMULA

Ini merupakan salah satu prioritas tertinggi.

Jangan membuat repository yang membingungkan.

Jangan menampilkan seluruh infrastruktur internal kepada pelajar.

Pelajar harus bisa memahami repository tanpa harus mempelajari arsitektur repository itu sendiri.

Gunakan struktur sederhana berikut sebagai rancangan awal:

```text
personal-software-engineering-academy/
│
├── README.md
├── MULAI-DI-SINI.md
├── AGENTS.md
├── Belajar.code-workspace
├── package.json
│
├── 01-MATERI/
│   ├── 00-orientasi/
│   ├── 01-komputer-dan-lingkungan/
│   ├── 02-logika-dan-algoritma/
│   ├── 03-programming-fundamentals/
│   ├── 04-javascript/
│   ├── 05-data-structures-and-algorithms/
│   ├── 06-git-and-github/
│   ├── 07-html-and-css/
│   ├── 08-typescript/
│   ├── 09-frontend-engineering/
│   ├── 10-backend-engineering/
│   ├── 11-database-engineering/
│   ├── 12-software-engineering/
│   ├── 13-software-testing/
│   ├── 14-software-architecture/
│   ├── 15-cybersecurity/
│   ├── 16-devops-and-cloud/
│   ├── 17-rust-engineering/
│   ├── 18-systems-programming/
│   ├── 19-ai-engineering/
│   ├── 20-ai-security/
│   └── 21-professional-career/
│
├── 02-PRAKTIKUM/
│   ├── 00-orientasi/
│   ├── 01-komputer/
│   ├── 02-logika/
│   ├── 03-javascript/
│   ├── 04-algoritma/
│   ├── 05-html-css/
│   ├── 06-typescript/
│   ├── 07-frontend/
│   ├── 08-backend/
│   ├── 09-database/
│   ├── 10-software-engineering/
│   ├── 11-security/
│   ├── 12-devops/
│   ├── 13-rust/
│   ├── 14-ai-engineering/
│   └── 15-project-labs/
│
├── 03-PROYEK/
│   ├── 00-beginner-projects/
│   ├── 01-frontend-projects/
│   ├── 02-backend-projects/
│   ├── 03-fullstack-projects/
│   ├── 04-security-projects/
│   ├── 05-rust-projects/
│   ├── 06-ai-projects/
│   └── 07-capstone-projects/
│
├── 04-PROGRES/
│   ├── README.md
│   ├── JURNAL.md
│   ├── hasil-latihan/
│   ├── evaluasi/
│   └── checkpoint/
│
└── .internal/
    ├── scripts/
    ├── tests/
    ├── schemas/
    ├── templates/
    ├── research/
    └── BUILD-STATUS.md
```

Struktur ini adalah pemisahan tanggung jawab, bukan kewajiban untuk membuat ribuan folder kosong.

Aturan:

1. Jangan membuat direktori kosong tanpa tujuan.
2. Jangan membuat terlalu banyak folder bertingkat.
3. Jangan membuat salinan materi yang sama di banyak lokasi.
4. Gunakan satu sumber utama untuk setiap materi.
5. Hubungkan teori, praktikum, dan proyek melalui tautan yang jelas.
6. Jangan menampilkan folder `.internal` kepada pemula dalam Explorer default.
7. Pastikan seluruh file mudah ditemukan melalui pencarian.
8. Jangan menggunakan nama folder yang tidak menjelaskan fungsinya.
9. Gunakan nomor urutan untuk materi yang memiliki tahapan.
10. Pertahankan konsistensi nama di seluruh repository.

## Satu-satunya pintu masuk

Pelajar hanya perlu mengetahui satu file:

MULAI-DI-SINI.md

README.md di GitHub harus mengarahkan langsung ke file tersebut.

Buat Belajar.code-workspace dengan tampilan Explorer yang sederhana.

Tampilan default pelajar hanya perlu memperlihatkan:

- MULAI-DI-SINI.md.
- 01-MATERI.
- 02-PRAKTIKUM.
- 03-PROYEK.
- 04-PROGRES.

Folder teknis disembunyikan dari tampilan pemula, tetapi tetap tersedia untuk pengembangan.

Jangan menampilkan seluruh teknologi, modul lanjutan, maupun konfigurasi internal di halaman pertama.

---

# 5. SISTEM NAVIGASI PEMBELAJARAN

Buat satu sistem navigasi yang selalu menjawab:

1. Saya sedang berada di tahap apa?
2. Apa yang harus saya pelajari sekarang?
3. File mana yang harus saya buka?
4. Apa yang harus saya pahami?
5. Apa yang harus saya kerjakan?
6. Bagaimana cara menjalankan kode?
7. Bagaimana mengetahui jawaban saya benar?
8. Apa yang harus dilakukan jika terjadi error?
9. Bagaimana cara meminta petunjuk?
10. Apa materi berikutnya?

Setiap sesi harus memiliki:

- Nomor sesi.
- Judul.
- Tujuan pembelajaran.
- Prasyarat.
- Materi yang dibuka.
- File contoh.
- File praktikum.
- Perintah menjalankan kode.
- Perintah pengujian.
- Kriteria keberhasilan.
- Tautan materi selanjutnya.

Jangan pernah membiarkan pelajar menebak sendiri file berikutnya.

Sediakan satu dashboard pembelajaran yang menunjukkan hanya satu rekomendasi kegiatan utama pada satu waktu.

Jika pelajar belum menguasai materi, arahkan ke remedial yang sesuai.

Jika sudah menguasai, arahkan ke materi berikutnya.

---

# 6. KURIKULUM UTAMA — COMPUTER SCIENCE DAN PROGRAMMING FUNDAMENTALS

Mulai dari nol.

## Tahap 0 — Computer and Development Environment

Materi:

- Apa itu komputer.
- Bagaimana komputer menerima instruksi.
- Perbedaan hardware dan software.
- CPU.
- RAM.
- Storage.
- Operating system.
- File dan folder.
- Ekstensi file.
- Path.
- File system.
- Terminal.
- Command line.
- VS Code.
- Code editor.
- Source code.
- Runtime.
- Compiler dan interpreter.
- Node.js.
- npm.
- Environment variables.
- Basic development workflow.

Praktikum:

- Mengenali file dan folder.
- Membuka folder di VS Code.
- Membuat file.
- Membuka terminal.
- Menjalankan perintah sederhana.
- Memeriksa Node.js.
- Menjalankan file JavaScript.
- Memahami working directory.

Jangan memulai dari argumen terminal, konfigurasi kompleks, atau framework.

## Tahap 1 — Programming Introduction

Materi:

- Apa itu programming.
- Apa itu program.
- Apa itu source code.
- Apa itu syntax.
- Apa itu statement.
- Apa itu expression.
- Apa itu output.
- Bagaimana program dijalankan.
- Bagaimana JavaScript berinteraksi dengan Node.js.
- Console.
- console.log().
- String.
- Number.
- Boolean.
- Null.
- Undefined.
- Komentar.
- Urutan eksekusi.

Praktikum pertama:

```javascript
console.log("Halo, dunia!");
```

Pelajar harus memahami kode tersebut sebelum lanjut.

## Tahap 2 — Computational Thinking

Materi:

- Problem solving.
- Decomposition.
- Pattern recognition.
- Abstraction.
- Algorithmic thinking.
- Pseudocode.
- Flowchart.
- Input.
- Process.
- Output.
- Conditions.
- Logical reasoning.
- Step-by-step execution.
- Trace table.
- Edge cases.

Praktikum:

- Menguraikan masalah menjadi langkah kecil.
- Membuat algoritma sederhana.
- Membuat flowchart.
- Memprediksi hasil algoritma.
- Mengubah algoritma menjadi JavaScript.

## Tahap 3 — JavaScript Fundamentals

Ajarkan secara bertahap:

1. Console output.
2. String.
3. Number.
4. Boolean.
5. Variables.
6. let dan const.
7. Data types.
8. Type conversion.
9. Operators.
10. Arithmetic.
11. Comparison.
12. Logical operators.
13. Conditional statements.
14. if, else, else if.
15. switch.
16. Loops.
17. for.
18. while.
19. break dan continue.
20. Functions.
21. Parameters.
22. Arguments.
23. Return values.
24. Scope.
25. Arrays.
26. Objects.
27. Array methods.
28. Object methods.
29. Destructuring.
30. Spread dan rest.
31. String methods.
32. Number methods.
33. Error handling.
34. try/catch.
35. Modules.
36. import/export.
37. JSON.
38. Basic asynchronous programming.
39. Promise.
40. async/await.
41. Fetch.
42. Event loop.
43. JavaScript runtime.

Jangan memberikan semua materi dalam satu sesi.

Buat urutan berdasarkan prasyarat dan kesulitan.

## Tahap 4 — Data Structures and Algorithms

Materi:

- Big O notation.
- Time complexity.
- Space complexity.
- Array.
- Linked list.
- Stack.
- Queue.
- Hash table.
- Set.
- Map.
- Tree.
- Binary tree.
- Binary search tree.
- Heap.
- Graph.
- Recursion.
- Sorting.
- Searching.
- Binary search.
- Two pointers.
- Sliding window.
- Breadth-first search.
- Depth-first search.
- Dynamic programming.
- Greedy algorithms.
- Basic algorithm optimization.

Praktikum harus menggunakan implementasi nyata, bukan sekadar definisi.

Berikan tantangan dari mudah ke sulit.

Pelajar harus bisa menjelaskan mengapa algoritma bekerja dan bagaimana kompleksitasnya.

---

# 7. VERSION CONTROL DAN SOFTWARE DEVELOPMENT WORKFLOW

Ajarkan Git dan GitHub secara terstruktur.

Materi:

- Version control.
- Repository.
- Working directory.
- Staging area.
- Commit.
- Git history.
- Branch.
- Merge.
- Merge conflict.
- Rebase.
- Pull request.
- Code review.
- Remote repository.
- GitHub workflow.
- Issue.
- Project board.
- Release.
- Semantic versioning.
- .gitignore.
- Conventional commits.
- Collaborative development.

Praktikum:

- Membuat repository.
- Menyimpan perubahan.
- Membaca diff.
- Mengembalikan perubahan.
- Membuat branch.
- Menyelesaikan konflik.
- Membuat pull request.
- Melakukan review kode.

Ajarkan sejak awal bahwa Git merupakan bagian dari workflow profesional.

Namun, jangan membuat Git branching sebagai syarat sebelum pelajar mampu menjalankan program sederhana.

---

# 8. WEB DEVELOPMENT FUNDAMENTALS

## HTML

Materi:

- Struktur dokumen.
- Semantic HTML.
- Headings.
- Paragraph.
- Links.
- Images.
- Lists.
- Tables.
- Forms.
- Input types.
- Buttons.
- Accessibility.
- ARIA.
- SEO fundamentals.
- HTML validation.

Praktikum:

Membangun halaman profil, halaman bisnis, formulir, dan landing page.

## CSS

Materi:

- CSS syntax.
- Selectors.
- Cascade.
- Specificity.
- Inheritance.
- Box model.
- Display.
- Position.
- Flexbox.
- Grid.
- Responsive design.
- Media queries.
- Typography.
- Colors.
- Spacing.
- Variables.
- Transitions.
- Animations.
- Layout systems.
- CSS architecture.

Praktikum:

- Membuat layout.
- Membuat navbar.
- Membuat card.
- Membuat hero section.
- Membuat responsive website.
- Menganalisis layout yang rusak.

## Browser Engineering

Materi:

- Browser rendering.
- DOM.
- CSSOM.
- Rendering pipeline.
- JavaScript execution.
- Events.
- Event bubbling.
- Event delegation.
- Browser DevTools.
- Network panel.
- Storage.
- Cookies.
- Local storage.
- Session storage.
- Browser security.

Praktikum harus menggunakan browser dan DevTools secara langsung.

---

# 9. TYPESCRIPT ENGINEERING

Materi:

- JavaScript versus TypeScript.
- Static typing.
- Type inference.
- Primitive types.
- Union types.
- Intersection types.
- Type aliases.
- Interfaces.
- Generics.
- Utility types.
- Narrowing.
- Type guards.
- Enums.
- Modules.
- Declaration files.
- Strict mode.
- Advanced types.
- Type-safe API.
- Type-safe application architecture.

Praktikum:

- Mengubah JavaScript menjadi TypeScript.
- Membuat model data.
- Memperbaiki type errors.
- Membuat generic functions.
- Mengembangkan aplikasi dengan strict typing.

Jangan memperkenalkan TypeScript sebelum JavaScript dasar cukup dipahami.

---

# 10. FRONTEND ENGINEERING

Gunakan React sebagai framework/library utama jalur frontend.

Materi:

- Component architecture.
- JSX.
- Props.
- State.
- Event handling.
- Conditional rendering.
- Lists and keys.
- Forms.
- Controlled components.
- Hooks.
- useState.
- useEffect.
- useRef.
- useMemo.
- useCallback.
- Context.
- Custom hooks.
- Routing.
- Data fetching.
- Error boundaries.
- State management.
- Performance.
- Accessibility.
- Component testing.
- Frontend architecture.

Framework dan tools lanjutan:

- React.
- Next.js.
- Tailwind CSS.
- React Router.
- TanStack Query.
- Zustand atau alternatif state management yang sesuai.
- Playwright.

Ajarkan CSS sebelum Tailwind.

Ajarkan JavaScript dan TypeScript sebelum React.

Ajarkan React sebelum Next.js.

Buat proyek frontend yang benar-benar berfungsi.

Vue dapat disediakan sebagai jalur pembanding atau pilihan lanjutan, bukan sebagai materi utama yang harus dipelajari bersamaan dengan React.

---

# 11. BACKEND ENGINEERING

Gunakan Node.js sebagai runtime utama.

Materi:

- Server-side programming.
- Node.js architecture.
- Event loop.
- Modules.
- File system.
- Environment variables.
- Package management.
- HTTP fundamentals.
- Request.
- Response.
- Headers.
- Status codes.
- HTTP methods.
- REST API.
- API design.
- Routing.
- Middleware.
- Input validation.
- Error handling.
- Authentication.
- Authorization.
- Sessions.
- Cookies.
- JWT.
- Password hashing.
- Rate limiting.
- File uploads.
- Pagination.
- Filtering.
- Sorting.
- Caching.
- Background jobs.
- WebSockets.
- Logging.
- API documentation.
- OpenAPI.
- Backend testing.

Framework utama:

- Express.

Framework lanjutan:

- NestJS.

Alternatif:

- Laravel dengan PHP sebagai jalur backend alternatif.

Ajarkan konsep backend dan HTTP sebelum framework.

Praktikum wajib mencakup pembuatan API sungguhan yang dapat diuji.

---

# 12. DATABASE ENGINEERING

Ajarkan database dari konsep dasar.

Materi:

- Apa itu database.
- Relational database.
- Tables.
- Rows.
- Columns.
- Primary keys.
- Foreign keys.
- Relationships.
- SQL.
- SELECT.
- INSERT.
- UPDATE.
- DELETE.
- WHERE.
- JOIN.
- GROUP BY.
- ORDER BY.
- Subqueries.
- Constraints.
- Indexes.
- Normalization.
- Transactions.
- ACID.
- Isolation levels.
- Query optimization.
- Query plans.
- Backup and restore.
- Database security.
- Connection pooling.

Database utama:

PostgreSQL.

ORM:

- Prisma sebagai jalur utama.
- Drizzle sebagai pembanding lanjutan.

Jangan mengajarkan ORM sebelum pelajar memahami SQL dan relasi database.

Praktikum:

- Membuat database.
- Mendesain tabel.
- Membuat relasi.
- Melakukan query.
- Menguji transaksi.
- Menghubungkan database dengan backend.
- Menangani kesalahan data.

---

# 13. SOFTWARE ENGINEERING FUNDAMENTALS

Ini bukan hanya tentang menulis kode.

Ajarkan bagaimana software dibangun secara profesional.

Materi:

- Software development lifecycle.
- Requirements engineering.
- Functional requirements.
- Non-functional requirements.
- User stories.
- Acceptance criteria.
- Software specification.
- System decomposition.
- Modular design.
- Separation of concerns.
- DRY.
- KISS.
- YAGNI.
- SOLID.
- Clean code.
- Code readability.
- Maintainability.
- Refactoring.
- Technical debt.
- Design patterns.
- Dependency injection.
- Error handling strategies.
- Logging.
- Code review.
- Documentation.
- Collaboration.
- Agile fundamentals.
- Scrum fundamentals.
- Kanban.
- Release management.

Setiap konsep harus dihubungkan dengan contoh implementasi nyata.

---

# 14. SOFTWARE TESTING AND QUALITY ENGINEERING

Materi:

- Testing fundamentals.
- Unit testing.
- Integration testing.
- End-to-end testing.
- Component testing.
- API testing.
- Contract testing.
- Regression testing.
- Smoke testing.
- Performance testing.
- Load testing.
- Stress testing.
- Accessibility testing.
- Security testing.
- Test-driven development.
- Behavior-driven development.
- Mocking.
- Stubbing.
- Test fixtures.
- Test coverage.
- Continuous testing.

Tools:

- Node.js test runner.
- Vitest.
- Jest jika relevan.
- Playwright.
- Testing Library.
- Appropriate API testing tools.

Pelajar harus menulis dan menjalankan test sendiri.

Jangan hanya memberikan hasil pengujian.

Ajarkan cara membaca test failure dan menemukan penyebabnya.

---

# 15. SOFTWARE ARCHITECTURE AND SYSTEM DESIGN

Materi:

- Software architecture fundamentals.
- Layered architecture.
- Monolithic architecture.
- Modular monolith.
- Clean architecture.
- Hexagonal architecture.
- Domain-driven design fundamentals.
- Design patterns.
- Dependency inversion.
- Service boundaries.
- Event-driven architecture.
- Distributed systems.
- Microservices.
- Message queues.
- Caching architecture.
- Scalability.
- Availability.
- Reliability.
- Fault tolerance.
- Consistency.
- CAP theorem.
- Database scaling.
- Horizontal scaling.
- Vertical scaling.
- Load balancing.
- System design.
- Trade-off analysis.

Mulai dari aplikasi sederhana.

Jangan memulai dengan microservices sebelum memahami aplikasi monolitik.

Gunakan studi kasus dan diagram arsitektur.

Minta pelajar menjelaskan alasan di balik setiap keputusan desain.

---

# 16. CYBERSECURITY — DEFENSIVE SOFTWARE ENGINEERING

Keamanan merupakan bagian wajib dari seluruh kurikulum, bukan materi tambahan di akhir.

Tujuan:

Mampu merancang software dengan pendekatan secure-by-design dan defense-in-depth.

Pelajari dan praktikkan:

## Security Fundamentals

- CIA triad.
- Confidentiality.
- Integrity.
- Availability.
- Threat modeling.
- Attack surface.
- Risk assessment.
- Security controls.
- Least privilege.
- Defense in depth.
- Secure defaults.
- Zero trust fundamentals.

## Web Application Security

- OWASP Top 10 versi yang berlaku.
- OWASP ASVS.
- XSS.
- CSRF.
- SQL injection.
- SSRF.
- IDOR.
- Broken access control.
- Authentication weaknesses.
- Authorization weaknesses.
- Session security.
- Cookie security.
- CORS.
- CSP.
- Clickjacking.
- Input validation.
- Output encoding.
- File upload security.
- API security.
- Rate limiting.
- Secure password storage.

## Infrastructure Security

- Secrets management.
- Environment security.
- Dependency security.
- Supply chain security.
- Container security.
- Cloud security.
- TLS.
- Certificate management.
- Backup security.
- Logging and monitoring.
- Incident response.
- Vulnerability management.

## Secure Coding

- Secure code review.
- Static analysis.
- Dynamic analysis.
- Dependency scanning.
- Secret scanning.
- Security regression tests.
- Threat modeling.
- Security acceptance criteria.

## AI-Assisted Attack Awareness

Ajarkan pertahanan terhadap serangan yang menggunakan AI sebagai alat bantu.

Termasuk:

- AI-assisted phishing awareness.
- Automated vulnerability discovery awareness.
- AI-generated malicious input awareness.
- Automated attack scaling.
- AI-generated exploit attempts awareness.
- Social engineering awareness.
- Prompt injection.
- Indirect prompt injection.
- Insecure AI tool integration.
- Data leakage.
- Excessive agent permissions.

Praktikum harus menggunakan aplikasi lokal, lab terisolasi, atau lingkungan yang memang diizinkan.

Jangan mengarahkan pelajar menyerang sistem pihak ketiga tanpa izin.

Jangan menjanjikan aplikasi 100% tidak bisa diretas.

Ajarkan identifikasi risiko, pengujian pertahanan, mitigasi, dan verifikasi.

---

# 17. DEVOPS, CLOUD, AND INFRASTRUCTURE

Materi:

- Linux fundamentals.
- Shell fundamentals.
- Process management.
- Networking fundamentals.
- DNS.
- IP.
- Ports.
- TCP.
- TLS.
- HTTP.
- SSH.
- Environment configuration.
- Docker.
- Container.
- Docker Compose.
- Images.
- Volumes.
- Networks.
- CI/CD.
- GitHub Actions.
- Build pipelines.
- Automated testing pipelines.
- Deployment.
- Hosting.
- Cloud fundamentals.
- Infrastructure as code.
- Monitoring.
- Logging.
- Metrics.
- Tracing.
- Observability.
- Health checks.
- Rollback.
- Backup.
- Disaster recovery.
- Production troubleshooting.

Ajarkan deployment secara bertahap.

Gunakan layanan gratis atau lokal terlebih dahulu apabila memungkinkan.

Jangan mengharuskan layanan berbayar untuk menyelesaikan pelajaran dasar.

---

# 18. RUST ENGINEERING

Rust merupakan jalur engineering penting dalam akademi ini.

Namun, jangan memperkenalkan Rust kepada pelajar sebelum fondasi programming cukup kuat.

## Rust Fundamentals

- Apa itu Rust.
- Mengapa Rust digunakan.
- Rust toolchain.
- rustup.
- Cargo.
- Project structure.
- Variables.
- Mutability.
- Data types.
- Functions.
- Expressions.
- Control flow.
- Ownership.
- Borrowing.
- References.
- Lifetimes.
- Structs.
- Enums.
- Pattern matching.
- Option.
- Result.
- Error handling.
- Collections.
- Strings.
- Iterators.
- Traits.
- Generics.
- Modules.
- Crates.
- Testing.
- Documentation.

## Intermediate Rust

- Smart pointers.
- Box.
- Rc.
- Arc.
- RefCell.
- Interior mutability.
- Concurrency.
- Threads.
- Message passing.
- Shared state.
- Send and Sync.
- Async programming.
- Futures.
- Error design.
- Performance.
- Memory layout.

## Advanced Rust

- Unsafe Rust.
- FFI.
- Macro system.
- Procedural macros.
- Advanced lifetimes.
- Zero-cost abstractions.
- Performance optimization.
- Profiling.
- Systems programming.
- Memory safety review.

## Rust Ecosystem

- Tokio.
- Axum.
- Serde.
- SQLx.
- Tracing.
- Criterion.
- Cargo workspace.
- Rust testing ecosystem.

Praktikum:

- CLI tools.
- File processors.
- Data parsers.
- Concurrent applications.
- REST API.
- Database-connected backend.
- Secure services.

Rust harus memiliki jalur pembelajaran dan proyek nyata, bukan sekadar dokumentasi teori.

---

# 19. AI ENGINEERING

Ajarkan pengembangan aplikasi berbasis AI.

Materi:

- AI fundamentals.
- Machine learning overview.
- Deep learning overview.
- Large language models.
- Tokens.
- Context windows.
- Embeddings.
- Vector search.
- Prompt engineering.
- Structured outputs.
- Function calling.
- Tool calling.
- Retrieval augmented generation.
- RAG architecture.
- Vector databases.
- Model integration.
- API integration.
- AI application architecture.
- Agent fundamentals.
- Agent orchestration.
- Human-in-the-loop.
- Evaluation.
- Hallucination.
- Model limitations.
- Privacy.
- Cost optimization.
- Latency optimization.
- Reliability.
- AI observability.

Praktikum:

- Mengintegrasikan model melalui API.
- Membuat chatbot sederhana.
- Membuat aplikasi RAG.
- Membuat AI tool integration.
- Mengevaluasi kualitas output.
- Menguji respons tidak valid.
- Mengukur biaya dan latensi.

Gunakan dokumentasi resmi provider dan periksa versi API yang aktual.

Jangan mengarang kemampuan model atau API.

---

# 20. AI SECURITY

Buat jalur khusus AI Security.

Materi:

- Prompt injection.
- Indirect prompt injection.
- Jailbreak awareness.
- Tool misuse.
- Excessive agency.
- Data exfiltration.
- Sensitive information disclosure.
- Insecure output handling.
- Model supply chain.
- RAG poisoning awareness.
- Retrieval security.
- Access control in AI applications.
- Agent sandboxing.
- Tool permission boundaries.
- Human approval workflows.
- Untrusted input handling.
- AI security evaluation.
- AI red teaming in authorized environments.
- AI threat modeling.

Ajarkan:

1. Mengenali ancaman.
2. Memahami penyebab.
3. Membuat demonstrasi lokal yang aman.
4. Mengimplementasikan pertahanan.
5. Menguji efektivitas pertahanan.
6. Membuat dokumentasi risiko.

Jangan menyatakan sistem AI aman hanya karena prompt system dibuat panjang.

Gunakan validasi input dan output, pembatasan izin, sandbox, audit, serta kontrol akses.

---

# 21. FRAMEWORK AND TECHNOLOGY STRATEGY

Jangan memasukkan semua framework ke tahap pemula.

Gunakan urutan:

1. HTML.
2. CSS.
3. JavaScript.
4. DOM dan browser.
5. JavaScript intermediate.
6. TypeScript.
7. React.
8. Node.js.
9. HTTP dan REST API.
10. Express.
11. SQL.
12. PostgreSQL.
13. ORM.
14. Full-stack integration.
15. Next.js.
16. NestJS.
17. Advanced architecture.

Framework tambahan dapat tersedia sebagai jalur pilihan:

- Vue.
- Laravel.
- React Native.
- GraphQL.
- WebSocket.
- Redis.
- MongoDB.
- Kubernetes.
- Go.
- Python.
- PHP.

Teknologi alternatif tidak boleh mengganggu jalur utama.

Buat tabel perbandingan:

- Kegunaan.
- Kelebihan.
- Kekurangan.
- Prasyarat.
- Kapan digunakan.
- Contoh proyek.
- Prospek penerapan di industri.

Jangan membuat pelajar menghafal semua framework.

Fokus pada kemampuan memahami konsep dan memindahkan pengetahuan antar-teknologi.

---

# 22. MANDATORY THEORY-TO-PRACTICE LEARNING SYSTEM

Ini adalah persyaratan yang sangat penting.

Akademi tidak boleh menjadi kumpulan teori saja.

Gunakan target distribusi waktu pembelajaran:

- 20% teori.
- 10% membaca kode.
- 10% prediksi output.
- 35% coding mandiri.
- 15% debugging dan testing.
- 10% penalaran dan refleksi.

Setiap materi pemrograman harus memiliki komponen berikut:

1. Tujuan pembelajaran.
2. Prasyarat.
3. Penjelasan teori.
4. Analogi sederhana.
5. Penjelasan istilah teknis.
6. Cara kerja internal konsep.
7. Contoh kode yang dapat dijalankan.
8. Penjelasan kode per bagian.
9. Urutan eksekusi.
10. Tabel perubahan nilai.
11. Latihan membaca kode.
12. Latihan prediksi output.
13. Praktikum terbimbing.
14. Praktikum mandiri.
15. Debugging.
16. Automated testing.
17. Tantangan.
18. Studi kasus nyata.
19. Refleksi.
20. Troubleshooting.
21. Dokumentasi referensi.

Gunakan file source code nyata.

Jangan meletakkan seluruh latihan programming hanya dalam Markdown.

Buat file dengan ekstensi sesuai teknologi.

Contoh:

- .js
- .mjs
- .ts
- .tsx
- .html
- .css
- .rs
- .sql
- .json
- .yml
- .sh

Pelajar harus dapat membuka, mengedit, menjalankan, dan melakukan debugging terhadap file tersebut langsung di VS Code.

---

# 23. INDEPENDENT CODING MODE

Pelajar harus menjadi developer utama.

Codex adalah tutor, bukan pengganti pelajar.

Setiap latihan mandiri harus memiliki:

- Problem statement.
- Tujuan.
- Input.
- Expected output.
- Requirements.
- Constraints.
- Acceptance criteria.
- Starter code.
- TODO.
- Automated tests bila sesuai.

Jangan memberikan implementasi jawaban lengkap di dalam starter file.

Pisahkan solusi acuan dari file yang dikerjakan pelajar.

Jangan mengubah kode pelajar tanpa persetujuan.

Jangan mengganti test agar kode yang salah menjadi lulus.

Jangan mengklaim kemampuan mandiri jika solusi dibuat oleh AI.

---

# 24. PROGRESSIVE AI TUTOR

Implementasikan lima tingkat bantuan.

LEVEL 1 — Conceptual Hint

Menjelaskan konsep yang relevan tanpa memberikan kode jawaban.

LEVEL 2 — Logical Hint

Membantu memecah masalah menjadi langkah-langkah.

LEVEL 3 — Pseudocode

Memberikan gambaran algoritma tanpa implementasi lengkap.

LEVEL 4 — Partial Code

Memberikan bantuan pada bagian yang benar-benar belum dipahami.

LEVEL 5 — Full Solution Review

Memberikan implementasi lengkap setelah pelajar mencoba atau secara eksplisit meminta solusi.

Default adalah LEVEL 1 atau LEVEL 2.

Jangan langsung memberikan solusi lengkap.

Setelah pelajar memberikan jawaban:

- Evaluasi bagian yang benar.
- Tunjukkan bagian yang salah.
- Jelaskan alasan.
- Berikan pertanyaan pengarah.
- Berikan kesempatan memperbaiki.
- Catat kelemahan pemahaman.
- Berikan latihan remedial bila diperlukan.

---

# 25. CODE READING, OUTPUT PREDICTION, AND DEBUGGING

Buat latihan khusus yang melatih kemampuan membaca kode.

Pelajar harus mampu menjelaskan:

- Apa fungsi setiap baris?
- Variabel apa yang dibuat?
- Nilai apa yang disimpan?
- Bagaimana nilai berubah?
- Bagaimana kondisi dievaluasi?
- Fungsi mana yang dipanggil?
- Kapan fungsi mengembalikan nilai?
- Mengapa output tertentu muncul?

Gunakan trace table.

Contoh:

| Langkah | Variabel | Nilai | Penjelasan |
|---|---|---|---|

Untuk debugging, berikan kode dengan kesalahan yang disengaja.

Jenis kesalahan:

- Syntax error.
- Runtime error.
- Logical error.
- Type error.
- Incorrect condition.
- Infinite loop.
- Incorrect calculation.
- Invalid input.
- API failure.
- Database failure.
- Authentication failure.
- Security vulnerability.
- Rust compiler errors.
- Ownership errors.
- Borrowing errors.

Ajarkan penggunaan:

- Terminal.
- Console.
- Breakpoints.
- Watch variables.
- Call stack.
- Debugger.
- Logs.
- Compiler diagnostics.
- Test output.

Jangan langsung memperbaiki kesalahan tanpa mengajarkan cara menemukan penyebabnya.

---

# 26. PROJECT-BASED LEARNING

Bangun proyek dari tingkat pemula sampai profesional.

## Beginner Projects

1. Hello World.
2. Simple calculator.
3. Personal information program.
4. Simple expense calculator.
5. Grade calculator.
6. Simple inventory application.
7. Command-line application.

## Frontend Projects

1. Personal profile website.
2. Business landing page.
3. Company profile.
4. Responsive website.
5. Portfolio website.
6. Interactive task manager.
7. Product catalog.
8. Dashboard.

## Backend Projects

1. Basic HTTP server.
2. REST API.
3. CRUD application.
4. Authentication service.
5. File upload service.
6. API with database.
7. Background job processing.

## Full-Stack Projects

1. Business management application.
2. Customer management application.
3. Inventory management system.
4. Booking application.
5. E-commerce fundamentals.
6. Admin dashboard.
7. SaaS application.

## Security Projects

1. Secure authentication.
2. Role-based access control.
3. Input validation laboratory.
4. Security regression testing.
5. Secure API project.
6. AI-integrated secure application.

## Rust Projects

1. Rust CLI.
2. File parser.
3. Concurrent processing tool.
4. REST API.
5. Database-connected backend.
6. Systems programming project.

## AI Projects

1. AI chatbot.
2. Document question-answering system.
3. RAG application.
4. AI tool integration.
5. AI-powered business application.
6. AI evaluation laboratory.

## Capstone Projects

Buat proyek akhir yang menggabungkan:

- Frontend.
- Backend.
- Database.
- Authentication.
- Authorization.
- Testing.
- Security.
- Deployment.
- Monitoring.
- Documentation.

Setiap proyek harus memiliki requirement, acceptance criteria, arsitektur, milestones, tests, dan demonstrasi.

Jangan membuat proyek selesai untuk pelajar.

Pelajar harus membangunnya sendiri.

---

# 27. DOCUMENTATION RESEARCH AND TECHNICAL REFERENCES

Dokumentasi harus menjadi bagian integral pembelajaran.

Lakukan riset terhadap dokumentasi resmi, standar teknis, spesifikasi, tutorial berkualitas, dan sumber pembelajaran yang dapat diverifikasi.

Prioritaskan:

## Programming

- MDN Web Docs.
- ECMAScript specification.
- JavaScript documentation.
- Node.js documentation.
- TypeScript documentation.

## Frontend

- React documentation.
- Next.js documentation.
- W3C documentation.
- Web.dev.
- MDN.

## Backend

- Node.js documentation.
- Express documentation.
- NestJS documentation.
- Laravel documentation.
- OpenAPI specification.

## Database

- PostgreSQL documentation.
- Prisma documentation.
- Drizzle documentation.

## Rust

- The Rust Programming Language Book.
- Rust standard library documentation.
- Cargo documentation.
- Tokio documentation.
- Axum documentation.
- SQLx documentation.

## Engineering

- Git documentation.
- GitHub documentation.
- Docker documentation.
- Linux documentation.
- Relevant engineering standards.

## Security

- OWASP.
- OWASP ASVS.
- NIST.
- CWE.
- CVE.
- Relevant official security advisories.

## AI

- Official AI provider documentation.
- Relevant model documentation.
- AI security standards.
- OWASP guidance for LLM applications.

Aturan riset:

1. Prioritaskan sumber primer.
2. Periksa tanggal dan versi dokumentasi.
3. Catat URL asli.
4. Catat tanggal akses.
5. Catat relevansi sumber dengan materi.
6. Verifikasi bahwa contoh API masih berlaku.
7. Jangan mengarang referensi.
8. Jangan menganggap seluruh internet telah ditelusuri.
9. Jangan menyalin seluruh dokumentasi pihak lain.
10. Jangan melewati paywall, autentikasi, robots.txt, atau ketentuan penggunaan.
11. Hormati lisensi dan hak cipta.
12. Gunakan ringkasan dan penjelasan orisinal.
13. Jika melakukan pengambilan data otomatis, gunakan hanya sumber yang mengizinkan dan batasi permintaan secara wajar.
14. Jika sumber tidak dapat diakses, nyatakan keterbatasannya.

Buat sistem referensi dengan metadata:

- Judul.
- Organisasi.
- URL.
- Versi.
- Tanggal publikasi jika tersedia.
- Tanggal akses.
- Materi yang didukung.
- Catatan relevansi.

Dokumentasi riset harus membantu pelajar memahami konsep, bukan sekadar menambah daftar tautan.

---

# 28. TROUBLESHOOTING AND CRITICAL THINKING

Setiap bidang harus melatih kemampuan menyelesaikan masalah.

Ajarkan metode:

1. Mengidentifikasi gejala.
2. Memahami expected behavior.
3. Mereproduksi masalah.
4. Mengumpulkan bukti.
5. Membuat hipotesis.
6. Menguji hipotesis.
7. Menemukan root cause.
8. Menerapkan perbaikan.
9. Menjalankan regression tests.
10. Mendokumentasikan hasil.

Setiap modul perlu pertanyaan:

- Mengapa solusi ini bekerja?
- Apa yang terjadi jika input berubah?
- Apa yang terjadi jika input kosong?
- Apa yang terjadi jika input salah?
- Apa alternatifnya?
- Apa kekurangan pendekatan ini?
- Bagaimana cara mengujinya?
- Bagaimana dampaknya terhadap performa?
- Bagaimana dampaknya terhadap keamanan?
- Bagaimana jika jumlah pengguna meningkat?
- Bagaimana jika layanan gagal?

Latih kemampuan menjelaskan keputusan engineering.

---

# 29. AUTOMATED TESTING AND VALIDATION INFRASTRUCTURE

Bangun sistem pengujian yang sesuai dengan setiap teknologi.

JavaScript:
- Node.js test runner atau Vitest.

TypeScript:
- Strict type checking.
- Automated tests.

Frontend:
- Component tests.
- Browser tests.
- Playwright.
- Accessibility tests.

Backend:
- Unit tests.
- Integration tests.
- API tests.
- Authentication tests.
- Authorization tests.

Database:
- Schema validation.
- Transaction tests.
- Query tests.

Rust:
- cargo check.
- cargo test.
- cargo clippy.
- cargo fmt.

Security:
- Dependency scanning.
- Secret scanning.
- Static analysis.
- Defensive regression tests.

Tambahkan validasi repository untuk:

- Broken links.
- Missing files.
- Invalid references.
- Incorrect lesson prerequisites.
- Missing practical exercises.
- Missing tests.
- Invalid code examples.
- Inconsistent curriculum metadata.

Jangan menganggap seluruh kode benar hanya karena dokumen tersedia.

Jalankan kode yang memang dapat dijalankan.

Laporkan bagian yang belum dapat diverifikasi.

---

# 30. MASTERY AND ASSESSMENT SYSTEM

Buat sistem penilaian berbasis kemampuan nyata.

Setiap kompetensi memiliki tingkat:

LEVEL 0 — Belum diperkenalkan.

LEVEL 1 — Memahami penjelasan.

LEVEL 2 — Mampu membaca dan memprediksi.

LEVEL 3 — Mampu mengubah contoh.

LEVEL 4 — Mampu membuat implementasi sendiri.

LEVEL 5 — Mampu melakukan debugging dan testing.

LEVEL 6 — Mampu menerapkan konsep dalam konteks berbeda dan menjelaskan keputusan engineering.

Pelajar tidak boleh naik hanya karena membaca materi.

Bukti penguasaan harus berasal dari:

- Jawaban penalaran.
- Prediksi output.
- Kode mandiri.
- Hasil eksekusi.
- Hasil pengujian.
- Debugging.
- Penjelasan solusi.
- Implementasi proyek.

Pisahkan status:

- Belum dimulai.
- Sedang dipelajari.
- Selesai dengan petunjuk.
- Selesai dengan bantuan parsial.
- Selesai secara mandiri.
- Sudah dikuasai.

Solusi yang dihasilkan AI tidak boleh dianggap sebagai pencapaian coding mandiri.

---

# 31. PROFESSIONAL CAREER READINESS

Buat jalur khusus untuk kesiapan kerja.

Materi:

- Software engineering career paths.
- Frontend developer.
- Backend developer.
- Full-stack developer.
- Software engineer.
- Systems engineer.
- Rust developer.
- DevOps engineer.
- Cloud engineer.
- Security engineer.
- AI engineer.
- QA automation engineer.
- Database engineer.

Ajarkan:

- Job description analysis.
- Skill mapping.
- Technical portfolio.
- GitHub portfolio.
- Project documentation.
- Resume.
- Technical CV.
- LinkedIn fundamentals.
- Technical interview.
- Coding interview.
- Data structure interview.
- System design interview.
- Behavioral interview.
- Code review.
- Team collaboration.
- Technical English.
- Professional communication.
- Estimation.
- Task breakdown.
- Requirement analysis.

Buat simulasi:

- Technical interview.
- Take-home assignment.
- Code review.
- Debugging interview.
- Project presentation.
- System design discussion.

Setiap proyek portofolio harus memiliki bukti bahwa pelajar benar-benar memahami implementasinya.

Jangan menjadikan jumlah teknologi yang dipelajari sebagai ukuran utama kesiapan kerja.

---

# 32. LEARNING WORKFLOW DI VS CODE

Buat workflow yang sangat mudah.

Pelajar harus dapat:

1. Membuka workspace.
2. Membuka MULAI-DI-SINI.md.
3. Melihat satu materi yang harus dikerjakan.
4. Membuka teori.
5. Membuka file contoh.
6. Membuka latihan.
7. Menulis kode.
8. Menjalankan program.
9. Menjalankan pengujian.
10. Melihat hasil.
11. Meminta petunjuk.
12. Melakukan debugging.
13. Mencatat progres.
14. Melanjutkan sesi berikutnya.

Buat VS Code Tasks jika bermanfaat.

Buat perintah yang sederhana.

Jangan membuat pelajar menggunakan CLI kompleks sebelum memahami terminal.

Pada tahap awal, gunakan perintah sederhana seperti:

```bash
node nama-file.js
```

Node.js sudah terinstal pada komputer pelajar.

Periksa versi terlebih dahulu dan jangan meminta instalasi ulang jika sudah memenuhi kebutuhan.

Jangan mewajibkan Docker, database, framework, atau dependency berat untuk latihan pertama.

Gunakan fitur bawaan Node.js selama masih mencukupi.

---

# 33. PROJECT DEVELOPMENT RULES

Saat membangun repository:

- Jangan membuat seluruh materi menjadi placeholder.
- Jangan membuat file hanya untuk memenuhi jumlah folder.
- Jangan menambahkan framework tanpa tujuan pembelajaran.
- Jangan menulis teori dangkal.
- Jangan membuat contoh kode yang tidak bisa dijalankan.
- Jangan menyalin dokumentasi eksternal.
- Jangan membuat klaim bahwa sistem sudah lengkap jika masih ada bagian kosong.
- Jangan mengorbankan kejelasan demi banyaknya fitur.
- Jangan menampilkan seluruh kurikulum lanjutan sebagai tugas pemula.
- Jangan membiarkan pelajar memilih dari ratusan materi tanpa rekomendasi.

Gunakan arsitektur yang mudah dipelihara.

Pisahkan materi, praktikum, proyek, progress, dan infrastruktur.

Jaga agar seluruh komponen saling terhubung.

---

# 34. IMPLEMENTATION PHASES

Bangun akademi secara bertahap, tetapi tetapkan keseluruhan cakupan sejak awal.

## PHASE 1 — FOUNDATION AND NAVIGATION

Implementasikan:

- Struktur repository.
- README.
- MULAI-DI-SINI.
- AGENTS.md.
- VS Code workspace.
- Bahasa Indonesia policy.
- Curriculum map.
- Coverage matrix.
- Progress architecture.
- First learning workflow.

Pastikan pelajar tahu tepat satu tindakan pertama.

## PHASE 2 — COMPLETE BEGINNER EXPERIENCE

Implementasikan secara mendalam:

- Computer orientation.
- VS Code orientation.
- Terminal basics.
- Programming introduction.
- JavaScript first program.
- Strings and numbers.
- Variables.
- Data types.
- Operators.
- Conditions.
- Loops.
- Functions.
- Arrays.
- Objects.
- Basic algorithms.
- Code reading.
- Output prediction.
- Debugging.
- Independent exercises.

Setiap materi harus memiliki contoh dan latihan yang benar-benar bisa dijalankan.

## PHASE 3 — COMPUTER SCIENCE AND ENGINEERING FUNDAMENTALS

Implementasikan:

- Computational thinking.
- Algorithms.
- Data structures.
- Complexity.
- Git.
- Linux fundamentals.
- Networking basics.
- Software engineering practices.
- Testing.

## PHASE 4 — FRONTEND AND WEB ENGINEERING

Implementasikan:

- HTML.
- CSS.
- JavaScript in browser.
- DOM.
- Browser DevTools.
- TypeScript.
- React.
- Frontend testing.
- Next.js.

## PHASE 5 — BACKEND AND DATABASE

Implementasikan:

- Node.js.
- HTTP.
- REST API.
- Express.
- Authentication.
- Authorization.
- SQL.
- PostgreSQL.
- ORM.
- Full-stack integration.

## PHASE 6 — SOFTWARE ENGINEERING AND SECURITY

Implementasikan:

- Architecture.
- Design patterns.
- Testing.
- Performance.
- Secure coding.
- OWASP.
- Application security.
- AI security.
- Code quality.

## PHASE 7 — RUST AND SYSTEMS PROGRAMMING

Implementasikan:

- Rust fundamentals.
- Ownership.
- Borrowing.
- Lifetimes.
- Error handling.
- Concurrency.
- Async.
- Systems programming.
- Rust projects.

## PHASE 8 — DEVOPS AND CLOUD

Implementasikan:

- Docker.
- CI/CD.
- Deployment.
- Cloud.
- Monitoring.
- Observability.
- Production engineering.

## PHASE 9 — AI ENGINEERING

Implementasikan:

- LLM fundamentals.
- API integration.
- RAG.
- Tool calling.
- AI application architecture.
- Evaluation.
- AI security.

## PHASE 10 — PROFESSIONAL PROJECTS AND CAREER

Implementasikan:

- Capstone.
- Portfolio.
- Technical interview.
- Job readiness.
- Professional workflow.
- Engineering assessment.

Jangan berhenti setelah membuat peta kurikulum.

Mulai implementasi nyata.

Jika seluruh cakupan terlalu besar untuk satu sesi Codex, selesaikan setiap fase secara berurutan, simpan status pengerjaan, dan lanjutkan dari checkpoint yang tersimpan.

Jangan mengklaim seluruh fase selesai sebelum benar-benar diverifikasi.

---

# 35. CURRICULUM COVERAGE MATRIX

Buat satu dokumen pusat yang mencatat seluruh bidang pembelajaran.

Setiap bidang harus memiliki:

- ID.
- Nama bidang.
- Daftar topik.
- Prasyarat.
- Learning outcomes.
- Materi teori.
- Praktikum.
- Contoh kode.
- Proyek.
- Testing.
- Security relevance.
- Dokumentasi referensi.
- Status implementasi.
- Status verifikasi.

Gunakan status:

- Belum direncanakan.
- Sudah dipetakan.
- Sedang dibuat.
- Materi tersedia.
- Praktikum tersedia.
- Pengujian tersedia.
- Sudah diverifikasi.
- Perlu pembaruan.

Tidak boleh ada topik yang hilang secara diam-diam.

Jika suatu topik belum diimplementasikan, masukkan ke backlog dan jelaskan prasyaratnya.

Bedakan antara:

- Core curriculum.
- Advanced curriculum.
- Optional specialization.
- Technology alternatives.

Jangan mengklaim mencakup setiap teknologi yang pernah dibuat. Fokus pada cakupan engineering yang terdefinisi, relevan, dan dapat diperbarui.

---

# 36. DEFINITION OF DONE

Repository hanya boleh dinyatakan siap digunakan apabila:

## Navigation

- Ada satu pintu masuk.
- Pelajar tahu file pertama.
- Pelajar tahu materi berikutnya.
- Tidak ada navigasi yang saling bertentangan.

## Learning

- Materi ditulis dalam Bahasa Indonesia.
- Teori menjelaskan alasan dan cara kerja.
- Ada contoh kode nyata.
- Ada latihan membaca kode.
- Ada prediksi output.
- Ada coding mandiri.
- Ada debugging.
- Ada automated tests.
- Ada troubleshooting.

## Technical

- Contoh dapat dijalankan.
- Struktur dapat dibangun.
- Tests dapat dieksekusi.
- Link valid.
- Tidak ada file penting yang hilang.
- Tidak ada solusi yang menimpa latihan mandiri.

## Progress

- Kemampuan tercatat berdasarkan bukti.
- Bantuan AI tercatat.
- Materi berikutnya dapat ditentukan.
- Pelajar dapat melanjutkan sesi sebelumnya.

## Security

- Materi security terintegrasi.
- Lab aman dan terisolasi.
- Risiko dijelaskan.
- Pertahanan diuji.
- Tidak ada klaim keamanan absolut.

## Career

- Ada proyek nyata.
- Ada capstone.
- Ada evaluasi kemampuan.
- Ada persiapan portofolio dan interview.

Jangan menyatakan sebuah modul lengkap hanya karena README sudah dibuat.

---

# 37. FINAL EXECUTION INSTRUCTIONS

Sekarang mulai membangun repository ini.

Urutan pekerjaan:

1. Periksa kondisi repository baru.
2. Tentukan arsitektur yang paling sesuai.
3. Buat struktur folder.
4. Buat aturan AGENTS.md.
5. Buat MULAI-DI-SINI.md.
6. Buat README.md.
7. Buat Belajar.code-workspace.
8. Buat peta kurikulum lengkap.
9. Buat coverage matrix.
10. Buat sistem progres.
11. Buat template materi.
12. Buat template praktikum.
13. Buat template proyek.
14. Implementasikan pembelajaran pemula secara lengkap.
15. Buat contoh kode yang dapat dijalankan.
16. Buat latihan mandiri.
17. Buat debugging laboratories.
18. Buat automated tests.
19. Lanjutkan implementasi berdasarkan fase.
20. Validasi hasil secara teknis.

Setelah setiap fase:

- Perbarui BUILD-STATUS.md.
- Perbarui coverage matrix.
- Catat modul yang sudah selesai.
- Catat modul yang belum selesai.
- Catat masalah yang ditemukan.
- Catat perintah validasi yang sudah dijalankan.
- Catat langkah berikutnya secara spesifik.

Jangan kehilangan konteks ketika sesi Codex berakhir.

Jangan mengulang pekerjaan yang sudah terverifikasi.

Jangan meminta pelajar memilih dari banyak pilihan teknis yang belum dipahami.

Ambil keputusan arsitektur yang rasional dan dokumentasikan alasannya.

Jika ada keterbatasan akses dokumentasi atau kemampuan eksekusi, jelaskan secara jujur.

Jangan membuat klaim palsu bahwa kode, tests, atau referensi sudah diverifikasi.

---

# FINAL PRINCIPLE

Saya tidak ingin sekadar membaca dokumentasi programming.

Saya ingin belajar menjadi seorang software engineer yang mampu berpikir, memahami, merancang, menulis, membaca, menguji, memperbaiki, mengamankan, dan mengembangkan software secara mandiri.

Repository ini harus menjadi lingkungan pembelajaran yang membimbing saya dari benar-benar nol sampai memiliki kemampuan engineering yang dapat dibuktikan.

Codex membangun akademinya.

Codex menjadi tutor dan reviewer.

Saya menjadi orang yang mengerjakan seluruh latihan dan proyek.

Jangan biarkan AI mengambil alih proses belajar saya.

Jangan biarkan struktur repository menghambat pembelajaran saya.

Jangan biarkan banyaknya teknologi membuat saya kehilangan arah.

Semua materi harus memiliki urutan, hubungan, alasan, praktik, dan evaluasi.

SELURUH PENJELASAN WAJIB DALAM BAHASA INDONESIA.

MULAI BANGUN PERSONAL SOFTWARE ENGINEERING ACADEMY DARI AWAL SEKARANG.

---

## S2

# ADDITIONAL MASTER SPECIFICATION
# INFRASTRUCTURE, ALGORITHMIC EFFICIENCY, CODE ARCHITECTURE, ANTI-OVERENGINEERING, AND DATABASE SCALABILITY

This specification extends the existing Personal Software Engineering Academy curriculum.

These subjects are mandatory competencies, not optional reading materials.

All explanations, examples, exercises, and technical instructions must use Bahasa Indonesia.

---

## 1. INFRASTRUCTURE ENGINEERING AND PRODUCTION SYSTEMS

Create a complete progressive Infrastructure Engineering learning path.

Teach the learner to understand the entire journey from source code to a running production application.

### A. Computer Infrastructure

Teach:

- CPU architecture fundamentals.
- RAM and memory hierarchy.
- Storage systems.
- SSD and HDD.
- Filesystems.
- Processes.
- Threads.
- Memory allocation.
- Virtual memory.
- Resource utilization.
- I/O operations.

Practical exercises:

- Observe running processes.
- Monitor memory usage.
- Inspect disk utilization.
- Identify resource-intensive applications.
- Understand how resource constraints affect applications.

### B. Operating Systems

Teach:

- Operating system fundamentals.
- Linux architecture.
- macOS development environment.
- Linux filesystem.
- Permissions.
- Users and groups.
- Processes.
- Signals.
- Services.
- System logs.
- Shell scripting.
- Package managers.
- Environment variables.

Practical exercises must use a safe local environment.

### C. Networking Infrastructure

Teach:

- OSI model.
- TCP/IP model.
- IP addressing.
- Subnets.
- Ports.
- DNS.
- DHCP.
- Routing.
- TCP.
- UDP.
- TLS.
- HTTPS.
- SSH.
- HTTP request lifecycle.
- Reverse proxy.
- Load balancers.
- Firewalls.
- NAT.

The learner must be able to explain what happens when a browser accesses a website.

### D. Server Engineering

Teach:

- Web servers.
- Application servers.
- Reverse proxies.
- Process management.
- Server configuration.
- Resource limits.
- Server logs.
- Health checks.
- Restart policies.
- Graceful shutdown.
- Server hardening.

### E. Containers and Deployment

Teach:

- Container fundamentals.
- Docker images.
- Containers.
- Volumes.
- Networks.
- Docker Compose.
- Multi-stage builds.
- Container security.
- Image optimization.
- Environment configuration.

Introduce containerization only after the learner understands the underlying application and server concepts.

### F. Cloud and Infrastructure Engineering

Teach:

- Cloud computing models.
- Compute services.
- Storage services.
- Networking services.
- Managed databases.
- IAM.
- Cloud permissions.
- Infrastructure as Code.
- Terraform fundamentals.
- Cloud cost management.
- Resource provisioning.
- Infrastructure monitoring.

Do not force a paid cloud account for beginner exercises.

### G. Production Engineering

Teach:

- CI/CD.
- Build pipelines.
- Deployment pipelines.
- Rollback.
- Release strategies.
- Blue-green deployment.
- Canary deployment.
- Monitoring.
- Logging.
- Metrics.
- Distributed tracing.
- Alerting.
- Observability.
- Reliability engineering.
- Availability.
- Recovery.
- Disaster recovery.
- Incident management.

### H. Capacity Planning

Teach the learner to estimate:

- CPU requirements.
- Memory requirements.
- Storage requirements.
- Network bandwidth.
- Database capacity.
- Concurrent users.
- Request volume.
- Expected growth.
- Operational cost.

Teach vertical and horizontal scaling.

Require evidence before recommending infrastructure upgrades.

---

## 2. ALGORITHMIC COMPLEXITY AND BIG O MASTERY

Create a dedicated learning pathway for algorithmic analysis.

Teach progressively:

- What algorithmic complexity means.
- Input size.
- Time complexity.
- Space complexity.
- Constant complexity.
- Logarithmic complexity.
- Linear complexity.
- Linearithmic complexity.
- Quadratic complexity.
- Exponential complexity.
- Factorial complexity.
- Best case.
- Average case.
- Worst case.
- Amortized analysis.

The learner must understand:

O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), and O(n!).

### Required practical activities

1. Read an algorithm.
2. Count relevant operations.
3. Create an execution trace.
4. Estimate complexity.
5. Compare alternative implementations.
6. Measure runtime.
7. Measure memory usage.
8. Use profiling tools.
9. Identify bottlenecks.
10. Optimize based on evidence.

Use JavaScript examples first, then compare with TypeScript and Rust where relevant.

Teach the difference between theoretical complexity and practical performance.

Do not teach Big O as a memorization exercise.

The learner must be able to explain why an algorithm has a particular complexity.

---

## 3. CODE STRUCTURE AND MAINTAINABLE SOFTWARE DESIGN

Create a complete curriculum on organizing source code.

Teach:

- Naming conventions.
- Functions.
- Modules.
- File responsibilities.
- Folder responsibilities.
- Separation of concerns.
- Cohesion.
- Coupling.
- Dependency direction.
- Encapsulation.
- Abstraction.
- Interfaces.
- Dependency management.
- Reusability.
- Testability.
- Maintainability.

Teach project structures using progressively more complex examples:

1. Single-file application.
2. Multiple-file application.
3. Module-based application.
4. Layered application.
5. Feature-based application.
6. Modular monolith.
7. Clean architecture.
8. Hexagonal architecture.
9. Distributed architecture.

Explain the trade-offs of each approach.

Provide practical refactoring exercises where the learner transforms poorly structured code into a clearer structure.

Do not introduce complex architectural patterns before the learner understands the problem they solve.

Require every architecture lesson to answer:

- What problem does this structure solve?
- What complexity does it introduce?
- What are its disadvantages?
- When is it appropriate?
- When is it unnecessary?

---

## 4. ANTI-OVERENGINEERING AND ENGINEERING JUDGMENT

This is a mandatory engineering principle throughout the entire academy.

Teach:

- KISS.
- YAGNI.
- DRY.
- SOLID.
- Separation of concerns.
- Avoid premature abstraction.
- Avoid premature optimization.
- Simplicity versus extensibility.
- Technical debt.
- Architecture trade-offs.
- Complexity budgets.
- Maintainability costs.

### Mandatory design decision checklist

Before introducing a new abstraction, library, framework, service, database, or infrastructure component, evaluate:

1. What concrete problem exists?
2. Can the current implementation solve it?
3. Is the problem recurring?
4. Is the proposed abstraction justified?
5. Does it make the system easier to maintain?
6. Does it introduce unnecessary dependencies?
7. What is the operational cost?
8. What is the security impact?
9. Can the design remain simpler?
10. What evidence justifies the added complexity?

### Architecture progression rules

Prefer:

- A simple script before a complex application architecture.
- A modular application before distributed services.
- A modular monolith before microservices.
- A simple deployment before Kubernetes.
- Direct SQL understanding before introducing ORM abstractions.
- Simple state management before complex global state systems.
- Explicit code before unnecessary generic frameworks.

Do not introduce microservices, event-driven infrastructure, distributed caching, message brokers, or complex orchestration unless the learning objective or actual requirements justify them.

For each architectural decision, provide a written explanation of the trade-off.

Use Architecture Decision Records when decisions materially affect the system.

The learner must practice choosing the simplest architecture that satisfies actual requirements.

---

## 5. DATABASE ENGINEERING, DATA LIFECYCLE, AND SCALABILITY

Expand the database curriculum beyond SQL and ORM.

The learner must understand how database structure, performance, security, and data volume evolve as an application grows.

### A. Data Modeling

Teach:

- Conceptual data models.
- Logical data models.
- Physical data models.
- ERD.
- Relationships.
- Cardinality.
- Normalization.
- Denormalization.
- Constraints.
- Referential integrity.
- Primary keys.
- Foreign keys.
- Composite keys.
- Unique constraints.

Practical exercises:

- Design a database for a small business.
- Design customer and transaction tables.
- Create appropriate relationships.
- Identify duplicated data.
- Refactor an inefficient schema.

### B. Query Performance

Teach:

- Index fundamentals.
- B-tree indexes.
- Composite indexes.
- Index selectivity.
- Query plans.
- EXPLAIN.
- EXPLAIN ANALYZE.
- Slow queries.
- N+1 query problems.
- Join optimization.
- Pagination.
- Cursor pagination.
- Batch operations.
- Connection pooling.
- Query monitoring.

Explain that indexes improve certain queries but consume storage and increase write overhead.

Require the learner to justify every important index.

### C. Data Growth Management

Teach:

- Database size monitoring.
- Table growth.
- Index growth.
- Storage capacity.
- Data retention.
- Data lifecycle management.
- Archiving.
- Data expiration.
- Data deletion.
- Partitioning.
- Historical data management.
- Log retention.
- Backup retention.
- Storage forecasting.

Explain the difference between:

- Too many records.
- Poor database schema.
- Too many indexes.
- Inefficient queries.
- Unbounded logs.
- Unnecessary duplicate data.
- Uncontrolled file storage.

Teach the learner how to identify the actual cause before changing database architecture.

### D. Database Scalability

Teach:

- Vertical scaling.
- Horizontal scaling.
- Read replicas.
- Replication.
- Partitioning.
- Sharding fundamentals.
- Caching.
- Materialized views.
- Connection pooling.
- Workload isolation.
- Database capacity planning.

Do not introduce sharding as a default solution.

Teach when a single PostgreSQL database is sufficient and when its limitations justify additional architecture.

### E. Database Reliability

Teach:

- Transactions.
- ACID.
- Isolation levels.
- Deadlocks.
- Backup.
- Restore.
- Point-in-time recovery.
- Migration management.
- Replication recovery.
- Disaster recovery.
- Data integrity verification.

Require practical backup-and-restore exercises.

A backup is not considered reliable until a restore has been tested.

### F. Database Security

Teach:

- Least privilege.
- Role-based access.
- Connection security.
- Secret management.
- SQL injection prevention.
- Encryption.
- Audit logging.
- Sensitive data handling.
- Secure migrations.
- Backup protection.

### G. Database Project

Build a complete progressive database laboratory using PostgreSQL.

The learner must:

1. Design the schema.
2. Explain relationships.
3. Implement migrations.
4. Insert sample data.
5. Write SQL queries.
6. Analyze query plans.
7. Identify slow queries.
8. Add appropriate indexes.
9. Measure storage growth.
10. Define retention rules.
11. Perform backup and restore.
12. Document scaling decisions.

---

## 6. PERFORMANCE ENGINEERING

Create a dedicated performance engineering pathway.

Teach:

- Performance fundamentals.
- CPU bottlenecks.
- Memory bottlenecks.
- I/O bottlenecks.
- Network bottlenecks.
- Profiling.
- Benchmarking.
- Load testing.
- Stress testing.
- Latency.
- Throughput.
- Concurrent requests.
- Memory leaks.
- Garbage collection.
- Database bottlenecks.
- Frontend performance.
- Backend performance.
- Caching strategies.

Teach how to distinguish symptoms from root causes.

Do not optimize code without measuring a meaningful problem.

Require a baseline measurement before performance changes.

Compare performance before and after optimization.

Explain the trade-offs of every optimization.

---

## 7. INTEGRATION WITH EXISTING CURRICULUM

Integrate these subjects with the existing learning path.

Required progression:

COMPUTER FUNDAMENTALS
→ PROGRAMMING FUNDAMENTALS
→ COMPUTATIONAL THINKING
→ DATA STRUCTURES AND ALGORITHMS
→ BIG O
→ CODE STRUCTURE
→ GIT AND SOFTWARE WORKFLOW
→ WEB ENGINEERING
→ BACKEND AND DATABASE
→ SOFTWARE ARCHITECTURE
→ SECURITY
→ PERFORMANCE ENGINEERING
→ INFRASTRUCTURE
→ CLOUD AND PRODUCTION ENGINEERING

This is a dependency-aware learning path, not a rigid rule that prohibits revisiting earlier concepts.

Introduce concepts when prerequisites are sufficient.

Reinforce them in later projects.

For example:

- Teach basic Big O after loops and arrays.
- Reinforce Big O during data structure implementation.
- Apply complexity analysis to database and backend performance later.
- Teach simple project organization before advanced architecture.
- Teach database design before ORM.
- Teach server and network fundamentals before advanced cloud infrastructure.
- Teach basic Linux before Docker.
- Teach deployment before complex orchestration.
- Teach performance measurement before optimization.

---

## 8. REQUIRED PRACTICAL ENGINEERING PROJECTS

Include projects that combine these subjects.

### Project A — Efficient CLI Application

Demonstrate:

- Data structures.
- Algorithms.
- Big O.
- Code organization.
- Testing.
- Error handling.

### Project B — Structured Full-Stack Application

Demonstrate:

- Frontend.
- Backend.
- PostgreSQL.
- API.
- Authentication.
- Code architecture.
- Automated testing.

### Project C — Database Growth Laboratory

Create a local dataset that simulates growing business records.

Teach:

- Data volume measurement.
- Query performance.
- Index trade-offs.
- Pagination.
- Retention.
- Archiving.
- Backup and restore.
- Capacity planning.

Do not require a large paid infrastructure.

### Project D — Infrastructure and Deployment Laboratory

Teach:

- Linux.
- Networking.
- Server setup.
- Docker.
- Reverse proxy.
- TLS.
- Deployment.
- Logs.
- Monitoring.
- Rollback.

### Project E — Performance and Scalability Laboratory

Simulate increasing application traffic.

Measure:

- Latency.
- Throughput.
- CPU.
- Memory.
- Database load.
- Error rates.

Identify bottlenecks before selecting an optimization.

### Project F — Architecture Refactoring Laboratory

Start with an intentionally poorly structured but working application.

Ask the learner to:

- Identify code smells.
- Identify unnecessary abstractions.
- Find duplicated logic.
- Improve naming.
- Improve module boundaries.
- Reduce coupling.
- Add tests.
- Refactor without changing expected behavior.

The goal is to teach when to simplify and when to introduce structure.

---

## 9. ADDITIONAL DEFINITION OF DONE

These competencies are not complete until the learner can demonstrate:

INFRASTRUCTURE:
Explain the journey from source code to a running production application.

BIG O:
Analyze code complexity and justify the result.

CODE STRUCTURE:
Design a maintainable project structure and explain its boundaries.

ANTI-OVERENGINEERING:
Choose a simple solution and explain why additional complexity is unnecessary.

DATABASE:
Design, query, monitor, optimize, back up, restore, and manage data growth.

PERFORMANCE:
Measure a bottleneck, identify its root cause, and verify an improvement.

SCALABILITY:
Explain when scaling is necessary and justify the chosen approach.

Do not mark these competencies complete merely because their theory documents exist.

Require actual implementation, tests, and explanations.

---

# FINAL INSTRUCTION

Integrate this specification into the main Personal Software Engineering Academy curriculum.

Do not create a disconnected collection of additional lessons.

Ensure every subject is connected to prerequisites, practical exercises, projects, and later engineering applications.

Prioritize clear reasoning, maintainability, security, measurable performance, operational reliability, and engineering judgment.

The learner must understand not only how to build software, but also how to keep it understandable, efficient, secure, maintainable, and reliable as it grows.

---

## S3

# SPESIFIKASI WAJIB — LANGUAGE, SYNTAX, SEMANTICS, AND FRAMEWORK MASTERY

Integrasikan seluruh persyaratan berikut ke dalam kurikulum utama Personal Software Engineering Academy.

Jangan membuatnya sebagai kumpulan materi terpisah yang tidak berhubungan dengan alur pembelajaran utama.

Seluruh penjelasan wajib menggunakan Bahasa Indonesia.

## 1. TUJUAN PENGUASAAN BAHASA

Pelajar tidak boleh hanya mengetahui cara menyalin atau menjalankan kode.

Pelajar harus memahami bahasa pemrograman dari sisi:

- Syntax: aturan penulisan.
- Semantics: makna kode.
- Grammar: aturan penyusunan kode.
- Keywords: kata kunci bahasa.
- Identifiers: nama pengenal.
- Literals: nilai yang ditulis langsung.
- Expressions: ekspresi yang menghasilkan nilai.
- Statements: instruksi program.
- Operators: operator.
- Type system: sistem tipe data.
- Control flow: alur kendali.
- Execution model: model eksekusi.
- Memory model: model memori.
- Error handling: penanganan kesalahan.
- Standard library: pustaka standar.
- Modules: pembagian program.
- Runtime: lingkungan eksekusi.
- Compiler: penerjemahan kode.
- Interpreter: mekanisme interpretasi kode apabila relevan.
- Ecosystem: ekosistem teknologi.
- Package management: pengelolaan dependensi.
- Language-specific best practices.
- Language-specific security risks.

Sesuaikan konsep dengan karakteristik masing-masing bahasa.

Jangan menganggap HTML, CSS, SQL, JSON, YAML, dan bahasa pemrograman umum memiliki model eksekusi yang sama.

## 2. CAKUPAN BAHASA DAN TEKNOLOGI

Jalur utama:

- HTML.
- CSS.
- JavaScript.
- TypeScript.
- SQL.
- Rust.
- Bash dan Shell.
- JSON.
- YAML.
- Markdown.

Jalur alternatif atau spesialisasi:

- PHP.
- Python.
- Go.

Jangan memperkenalkan seluruh bahasa secara bersamaan.

Gunakan JavaScript sebagai bahasa pertama untuk membangun kemampuan programming.

Perkenalkan TypeScript setelah JavaScript.

Perkenalkan Rust setelah pelajar mampu membuat program kecil secara mandiri.

Gunakan bahasa lain ketika terdapat kebutuhan pembelajaran yang jelas.

## 3. STRUKTUR PENGAJARAN SETIAP BAHASA

Untuk setiap bahasa, ajarkan secara bertahap:

### A. Pengenalan

- Apa bahasa ini?
- Mengapa bahasa ini dibuat?
- Apa masalah yang diselesaikannya?
- Apa karakteristiknya?
- Di mana bahasa ini digunakan?
- Apa kelebihan dan keterbatasannya?
- Kapan bahasa ini sebaiknya digunakan?
- Kapan bahasa ini tidak diperlukan?

### B. Lingkungan Eksekusi

- Bagaimana kode dibuat?
- Bagaimana kode disimpan?
- Bagaimana kode dijalankan?
- Apa yang terjadi ketika program dijalankan?
- Apakah menggunakan runtime, compiler, interpreter, browser, atau mesin database?
- Bagaimana cara membaca output?
- Bagaimana cara membaca error?

### C. Syntax Fundamentals

Ajarkan setiap syntax yang relevan secara bertahap.

Jelaskan:

- Kata kunci.
- Simbol.
- Tanda kurung.
- Tanda kutip.
- Titik.
- Koma.
- Titik koma.
- Operator.
- Whitespace.
- Indentation.
- Komentar.
- Identifier.
- Literal.

Jelaskan simbol ketika pertama kali diperkenalkan.

Jangan mengasumsikan pelajar sudah mengetahui arti simbol dalam kode.

### D. Semantics and Execution

Ajarkan:

- Makna setiap instruksi.
- Urutan evaluasi.
- Prioritas operator.
- Perubahan nilai.
- Aliran data.
- Pemanggilan fungsi.
- Nilai kembali.
- Side effects.
- Scope.
- Mutability.
- Error propagation.

Gunakan tabel telusur dan visualisasi bila membantu.

### E. Programming Paradigms

Ajarkan secara progresif:

- Procedural programming.
- Imperative programming.
- Declarative programming.
- Functional programming.
- Object-oriented programming.
- Event-driven programming.
- Asynchronous programming.
- Concurrent programming.

Jelaskan perbedaan pendekatan dan kapan setiap pendekatan berguna.

Jangan memaksakan satu paradigma untuk setiap masalah.

### F. Internal Mechanisms

Ajarkan sesuai karakteristik bahasa:

- Parsing.
- Compilation.
- Interpretation.
- Abstract syntax tree.
- Runtime execution.
- Memory management.
- Stack dan heap.
- Garbage collection.
- Ownership.
- Borrowing.
- Call stack.
- Event loop.
- Concurrency.
- Parallelism.

Perkenalkan hanya setelah prasyarat cukup.

### G. Professional Usage

Ajarkan:

- Penamaan variabel.
- Penamaan fungsi.
- Konvensi kode.
- Struktur file.
- Struktur folder.
- Formatting.
- Linting.
- Documentation.
- Modularization.
- Testing.
- Dependency management.
- Performance.
- Security.
- Maintainability.

## 4. STANDAR PENJELASAN CONTOH KODE

Setiap contoh kode yang memperkenalkan konsep baru harus memiliki:

1. Tujuan kode.
2. Masalah yang diselesaikan.
3. Source code nyata yang dapat dijalankan.
4. Penjelasan setiap bagian penting.
5. Arti syntax baru.
6. Arti simbol baru.
7. Data yang diproses.
8. Urutan eksekusi.
9. Perubahan nilai.
10. Expected output.
11. Alasan mengapa output tersebut muncul.
12. Kemungkinan kesalahan.
13. Cara menjalankan program.
14. Cara menguji program.
15. Alternatif implementasi apabila relevan.
16. Analisis kompleksitas apabila relevan.
17. Risiko keamanan apabila relevan.

Jangan hanya memberikan hasil akhir.

Ajarkan bagaimana manusia berpikir untuk menghasilkan kode tersebut.

## 5. LATIHAN MEMBACA DAN MENULIS SYNTAX

Buat latihan khusus:

- Mengenali keyword.
- Mengenali identifier.
- Mengenali operator.
- Mengenali tipe data.
- Membedakan expression dan statement.
- Membaca kode dari kiri ke kanan dan sesuai aturan evaluasi.
- Menentukan urutan eksekusi.
- Memprediksi output.
- Menemukan syntax error.
- Melengkapi kode yang belum selesai.
- Menulis ulang kode berdasarkan kebutuhan.
- Membuat program dari file kosong.

Jangan langsung menggunakan istilah teknis lanjutan pada latihan awal.

## 6. LANGUAGE-SPECIFIC CURRICULUM

### HTML

Cakup:

- Document structure.
- Tags.
- Elements.
- Attributes.
- Nesting.
- Semantic HTML.
- Forms.
- Multimedia.
- Tables.
- Accessibility.
- SEO.
- DOM.
- HTML parsing.
- Browser behavior.
- HTML validation.

### CSS

Cakup:

- Selectors.
- Properties.
- Values.
- Units.
- Cascade.
- Specificity.
- Inheritance.
- Box model.
- Normal flow.
- Display.
- Positioning.
- Flexbox.
- Grid.
- Responsive design.
- Media queries.
- Container queries.
- Custom properties.
- Pseudo-classes.
- Pseudo-elements.
- Transitions.
- Animations.
- Layout.
- CSS architecture.
- Rendering and performance.

### JavaScript

Cakup:

- Syntax fundamentals.
- Keywords.
- Variables.
- Data types.
- Operators.
- Expressions.
- Statements.
- Control flow.
- Functions.
- Scope.
- Arrays.
- Objects.
- Strings.
- Numbers.
- Dates.
- Collections.
- Closures.
- Hoisting.
- Lexical scope.
- Execution context.
- Call stack.
- Prototype.
- Prototype chain.
- Classes.
- Modules.
- Error handling.
- Iterators.
- Generators.
- Promises.
- Async/await.
- Event loop.
- Microtasks.
- DOM.
- Browser APIs.
- Node.js APIs.
- Memory.
- Garbage collection.
- Performance.
- Security.

### TypeScript

Cakup:

- Type system.
- Type inference.
- Type annotations.
- Interfaces.
- Type aliases.
- Union types.
- Intersection types.
- Generics.
- Utility types.
- Narrowing.
- Type guards.
- Structural typing.
- Advanced types.
- Compiler configuration.
- Strict mode.
- Declaration files.
- Type-safe architecture.
- Runtime validation versus compile-time typing.

### SQL

Cakup:

- SQL syntax.
- Data types.
- DDL.
- DML.
- DQL.
- DCL.
- TCL.
- Query expressions.
- Joins.
- Aggregation.
- Subqueries.
- CTE.
- Window functions.
- Transactions.
- Constraints.
- Indexing.
- Query execution.
- Query plans.
- Query optimization.
- Data modeling.
- Data lifecycle.
- Database security.
- Storage growth and scalability.

### Rust

Cakup:

- Syntax.
- Variables.
- Mutability.
- Types.
- Expressions.
- Statements.
- Functions.
- Control flow.
- Ownership.
- Borrowing.
- References.
- Lifetimes.
- Structs.
- Enums.
- Pattern matching.
- Option.
- Result.
- Traits.
- Generics.
- Collections.
- Iterators.
- Closures.
- Modules.
- Crates.
- Smart pointers.
- Memory management.
- Concurrency.
- Async.
- Macros.
- Unsafe Rust.
- FFI.
- Compiler diagnostics.
- Testing.
- Performance.
- Memory safety.
- Security.

Seluruh topik tersebut harus masuk dalam coverage matrix.

## 7. FRAMEWORK AND LIBRARY MASTERY

Untuk setiap framework atau library, ajarkan:

1. Pengertian.
2. Tujuan.
3. Masalah yang diselesaikan.
4. Cara kerja tanpa framework.
5. Cara kerja menggunakan framework.
6. Prasyarat.
7. Instalasi.
8. Konfigurasi.
9. Struktur proyek.
10. Entry point.
11. Core API.
12. Syntax khusus.
13. Lifecycle.
14. Execution flow.
15. State management jika relevan.
16. Data flow.
17. Internal abstractions.
18. Error handling.
19. Testing.
20. Debugging.
21. Performance.
22. Security.
23. Maintainability.
24. Deployment.
25. Kelebihan.
26. Kekurangan.
27. Trade-off.
28. Kapan digunakan.
29. Kapan tidak digunakan.

Framework utama:

- React.
- Next.js.
- Tailwind CSS.
- Express.
- NestJS.
- Prisma.
- Drizzle.
- Tokio.
- Axum.
- SQLx.
- Serde.

Framework alternatif:

- Vue.
- Laravel.
- Framework lain yang memiliki tujuan pembelajaran terdefinisi.

Bedakan secara jelas bahasa pemrograman, framework, library, runtime, ORM, database, build tool, dan infrastructure tool.

## 8. UNDERSTANDING BEFORE ABSTRACTION

Ajarkan konsep dasar sebelum menggunakan abstraksi.

Contoh:

- DOM sebelum React.
- CSS sebelum Tailwind.
- React sebelum Next.js.
- HTTP sebelum Express.
- Modular design sebelum NestJS.
- SQL sebelum Prisma dan Drizzle.
- Ownership sebelum Rust backend frameworks.
- Async Rust sebelum Tokio.
- Networking sebelum Axum.
- Operating system dan process sebelum Docker.
- Container sebelum Kubernetes.

Jangan mengharuskan seluruh materi dasar dikuasai secara sempurna sebelum teknologi lanjutan diperkenalkan.

Gunakan prasyarat yang relevan dan bukti pemahaman.

## 9. PRAKTIKUM BERJENJANG

Setiap konsep yang dapat dipraktikkan harus memiliki:

- Contoh runnable.
- Latihan membaca kode.
- Prediksi output.
- Latihan terbimbing.
- Latihan mandiri.
- Debugging.
- Pengujian.
- Tantangan.
- Studi kasus.

Tingkatkan kesulitan secara bertahap.

Pelajar harus menulis solusi sendiri.

Jangan menempatkan solusi lengkap di file latihan.

## 10. LANGUAGE REFERENCE AND CHEAT SHEET

Buat referensi yang mudah dicari untuk setiap bahasa.

Cakup:

- Daftar keyword.
- Daftar operator.
- Syntax.
- Tipe data.
- Standard library yang relevan.
- Contoh penggunaan.
- Kesalahan umum.
- Troubleshooting.
- Best practices.
- Referensi dokumentasi resmi.

Referensi ini digunakan sebagai alat bantu, bukan sebagai pengganti urutan pembelajaran utama.

Jangan mewajibkan pelajar menghafal seluruh keyword atau API.

Ajarkan cara membaca dan menggunakan dokumentasi.

## 11. DOCUMENTATION RESEARCH

Riset menggunakan sumber primer dan resmi, termasuk:

- Roadmap.sh sebagai pemeriksaan cakupan.
- MDN.
- WHATWG HTML Standard.
- W3C CSS specifications.
- ECMAScript specification.
- JavaScript documentation.
- Node.js documentation.
- TypeScript Handbook.
- React documentation.
- Next.js documentation.
- PostgreSQL documentation.
- The Rust Programming Language Book.
- Rust by Example.
- Rust Standard Library.
- Dokumentasi resmi setiap framework.

Gunakan dokumentasi sesuai versi teknologi yang benar-benar dipakai.

Jangan mengarang hasil riset.

Patuhi lisensi, hak cipta, ketentuan akses, dan rate limit.

Buat penjelasan orisinal dalam Bahasa Indonesia.

## 12. INTEGRASI ANTI-OVERENGINEERING

Setiap pembelajaran bahasa dan framework harus mengajarkan cara memilih solusi yang proporsional.

Jangan menggunakan framework ketika bahasa dasar sudah cukup.

Jangan membuat fungsi, class, interface, abstraction, atau design pattern tanpa kebutuhan yang jelas.

Ajarkan kapan harus menggunakan satu file, beberapa file, module, dan struktur proyek yang lebih kompleks.

Ajarkan optimasi berdasarkan pengukuran, bukan asumsi.

Hubungkan pembelajaran bahasa dengan Big O, performa, keamanan, infrastruktur, database, dan maintainability secara bertahap.

## 13. DEFINITION OF MASTERY

Pelajar dianggap menguasai suatu konsep apabila dapat:

- Menjelaskan teori.
- Membaca syntax.
- Menjelaskan makna kode.
- Memprediksi hasil.
- Menulis implementasi mandiri.
- Menjalankan program.
- Mengidentifikasi kesalahan.
- Melakukan debugging.
- Menguji solusi.
- Menjelaskan alternatif.
- Mengidentifikasi trade-off.
- Menerapkannya pada masalah yang berbeda.

Jangan menganggap pelajar sudah menguasai suatu bahasa hanya karena telah menyelesaikan tutorial framework.

## FINAL REQUIREMENT

Pastikan seluruh bahasa, framework, library, runtime, tools, dan teknologi yang tercantum dalam Master Prompt memiliki:

- Prasyarat pembelajaran.
- Teori.
- Penjelasan syntax.
- Penjelasan logika.
- Contoh kode.
- Praktikum mandiri.
- Debugging.
- Testing.
- Troubleshooting.
- Referensi.
- Evaluasi kompetensi.
- Hubungan dengan proyek nyata.

Masukkan seluruh cakupan tersebut ke dalam curriculum coverage matrix.

Jangan menandai materi selesai apabila baru tersedia judul atau teori tanpa praktikum.

Pertahankan satu pintu masuk melalui MULAI-DI-SINI.md.

Jangan membuat struktur repository lebih membingungkan akibat penambahan materi ini.

Pelajar harus mampu memahami bahasa pemrograman, bukan sekadar menggunakan hasil kode yang dibuat oleh AI.

---

## S4

# CRITICAL CORRECTION — COMPLETE CURRICULUM, SEQUENTIAL STRUCTURE, AND FINAL INTEGRATION

## 1. MISI UTAMA

Repository belajar-programming saat ini merupakan implementasi Personal Software Engineering Academy berdasarkan spesifikasi sebelumnya.

Namun, hasil implementasi masih memiliki masalah serius:

- Penomoran folder tidak berurutan.
- Beberapa bidang pembelajaran belum terlihat atau belum tersedia.
- Penomoran materi dan praktikum tidak selaras.
- Materi, contoh kode, praktikum, dan proyek terpisah sehingga membingungkan pelajar.
- Implementasi melompat ke bidang lanjutan sebelum menyelesaikan bidang sebelumnya.
- Terdapat kemungkinan folder kosong, placeholder, materi tidak lengkap, serta praktikum yang belum dibuat.
- Belum ada jaminan seluruh persyaratan Master Prompt sebelumnya telah diimplementasikan.

Saya adalah absolute beginner yang belum mampu membaca, memahami, menulis, dan menganalisis kode secara mandiri.

Saya membutuhkan repository yang benar-benar membimbing saya, bukan repository yang mengharuskan saya memahami struktur internalnya terlebih dahulu.

Tugasmu adalah memperbaiki seluruh permasalahan tersebut, menyelesaikan kekurangan implementasi, dan memastikan seluruh kurikulum terintegrasi.

JANGAN MEMBANGUN REPOSITORY BARU.

JANGAN MENGULANG PEKERJAAN YANG SUDAH LENGKAP DAN TERVERIFIKASI.

JANGAN HANYA MEMBUAT FOLDER ATAU FILE README UNTUK MEMBERIKAN KESAN BAHWA KURIKULUM SUDAH SELESAI.

Seluruh penjelasan wajib menggunakan Bahasa Indonesia.

---

## 2. AUDIT SELURUH REPOSITORY

Sebelum melakukan perubahan, periksa:

- Seluruh file dan folder.
- Git status.
- AGENTS.md.
- Master Prompt dan spesifikasi sebelumnya apabila tersimpan.
- Curriculum coverage matrix.
- BUILD-STATUS.md.
- Peta pembelajaran.
- Materi teori.
- Contoh kode.
- Praktikum.
- Proyek.
- Automated tests.
- Progress tracking.
- Referensi.
- Konfigurasi VS Code.
- Script internal.

Jangan hanya memeriksa nama folder. Periksa isi setiap modul secara relevan untuk menentukan kelengkapannya.

Identifikasi:

1. Materi yang belum dibuat.
2. Materi yang baru berupa placeholder.
3. Folder kosong.
4. Penomoran yang tidak berurutan.
5. Materi yang tidak memiliki praktikum.
6. Praktikum yang tidak memiliki penjelasan teori.
7. Materi yang tidak memiliki contoh kode.
8. Kode yang belum dapat dijalankan.
9. Materi yang terlalu dangkal.
10. Materi duplikat.
11. Tautan yang rusak.
12. Prasyarat pembelajaran yang tidak konsisten.
13. Topik lanjutan yang diperkenalkan terlalu dini.
14. Sistem pengujian yang belum berfungsi.
15. Proyek yang belum memiliki requirement dan starter code.

Buat laporan audit internal yang dapat diperbarui.

Jangan berhenti setelah membuat laporan audit. Lanjutkan perbaikan dan implementasi.

---

## 3. REFACTOR STRUKTUR REPOSITORY

Gunakan satu struktur pembelajaran utama yang terintegrasi.

Jangan lagi memisahkan seluruh teori, praktikum, dan proyek menjadi tiga pohon folder paralel yang memiliki penomoran berbeda.

Setiap bidang pembelajaran harus menyimpan teori, contoh kode, latihan, debugging, evaluasi, dan proyek relevannya di lokasi yang mudah ditemukan.

Gunakan rancangan utama berikut:

```text
belajar-programming/
├── 00-MULAI-DI-SINI.md
├── 01-orientasi/
├── 02-komputer-dan-terminal/
├── 03-javascript-dasar/
├── 04-logika-dan-problem-solving/
├── 05-javascript-lanjutan/
├── 06-struktur-data-dan-big-o/
├── 07-git-dan-github/
├── 08-html/
├── 09-css/
├── 10-javascript-browser/
├── 11-typescript/
├── 12-frontend-engineering/
├── 13-backend-engineering/
├── 14-database-engineering/
├── 15-fullstack-engineering/
├── 16-software-engineering/
├── 17-testing-dan-quality/
├── 18-software-architecture/
├── 19-cybersecurity/
├── 20-performance-dan-scalability/
├── 21-infrastruktur-dan-networking/
├── 22-devops-dan-cloud/
├── 23-rust-engineering/
├── 24-systems-programming/
├── 25-ai-engineering/
├── 26-ai-security/
├── 27-spesialisasi-tambahan/
├── 28-proyek-profesional/
├── 29-persiapan-karier/
├── 30-progres-belajar/
├── README.md
├── AGENTS.md
├── Belajar.code-workspace
└── .internal/
```

Struktur tersebut adalah target akhir, bukan perintah membuat semua folder kosong.

Gunakan nomor yang berurutan, nama yang deskriptif, dan penamaan konsisten.

Jangan menciptakan pohon folder pembelajaran paralel lainnya.

Migrasikan materi lama secara aman. Pertahankan isi, jawaban pelajar, konfigurasi, dan pengujian yang relevan.

Perbarui seluruh referensi, import, path pengujian, katalog kurikulum, dan script yang terdampak perpindahan.

Jangan menghapus materi lama sebelum memastikan hasil migrasinya lengkap.

Jangan menimpa perubahan milik pengguna.

Catat pemetaan lokasi lama ke lokasi baru.

---

## 4. SINGLE ENTRY POINT

File pertama yang harus dibuka pelajar adalah:

00-MULAI-DI-SINI.md

File tersebut harus memberikan:

- Penjelasan singkat tujuan akademi.
- Cara menggunakan repository.
- Cara membuka workspace VS Code.
- Posisi belajar saat ini.
- Satu materi yang harus dipelajari sekarang.
- File yang harus dibuka.
- File yang harus dikerjakan.
- Cara menjalankan kode.
- Cara memeriksa hasil.
- Langkah berikutnya.

Jangan menampilkan seluruh daftar teknologi sebagai tugas yang harus dikerjakan sekarang.

Gunakan navigasi yang jelas:

SEBELUMNYA → MATERI SEKARANG → SELANJUTNYA

Setiap materi wajib memberikan tautan langsung ke materi berikutnya.

Buat tampilan default Belajar.code-workspace yang sederhana.

Sembunyikan konfigurasi dan infrastruktur internal menggunakan pengaturan VS Code yang sesuai, tanpa menghilangkan akses terhadap materi penting.

Jangan membuat aplikasi dashboard berbasis web, LMS, atau frontend tambahan hanya untuk navigasi.

Gunakan Markdown dan fitur bawaan VS Code.

---

## 5. STANDAR STRUKTUR SETIAP MODUL

Gunakan struktur sederhana seperti berikut:

```text
03-javascript-dasar/
├── 00-panduan.md
├── 01-program-pertama/
│   ├── 01-teori.md
│   ├── 02-contoh.js
│   ├── 03-baca-kode.md
│   ├── 04-latihan.js
│   ├── 05-debugging.js
│   ├── 06-tantangan.js
│   └── 07-evaluasi.md
├── 02-teks-dan-angka/
├── 03-variabel/
└── ...
```

Sesuaikan ekstensi dan jumlah file berdasarkan kebutuhan teknologi.

Untuk HTML, CSS, SQL, Rust, dan teknologi lainnya gunakan source code yang sesuai.

Tidak perlu membuat tujuh file apabila konsep sederhana cukup dijelaskan dan dipraktikkan dalam lebih sedikit file.

Namun, seluruh komponen pembelajaran yang relevan tetap harus tersedia.

Jangan mengorbankan kualitas pembelajaran untuk mengejar jumlah file.

Jangan melakukan overengineering terhadap repository pembelajaran itu sendiri.

---

## 6. WAJIB MENYELESAIKAN KURIKULUM BERDASARKAN URUTAN

Setelah audit, tentukan modul paling awal yang belum lengkap.

Selesaikan modul tersebut sebelum membuka pekerjaan implementasi modul berikutnya.

Untuk setiap modul:

AUDIT → TEORI → CONTOH → LATIHAN → DEBUGGING → TESTING → VALIDASI → CHECKPOINT

Jangan melompat dari modul 05 langsung ke modul 12 atau 16 selama modul utama sebelumnya belum lengkap.

Materi lanjutan yang sudah tersedia harus dipertahankan, tetapi jangan dianggap sebagai alasan untuk melewati materi dasar.

Pengetahuan keamanan, Git, pengujian, dan struktur kode harus diperkenalkan sejak awal sesuai prasyaratnya, meskipun pendalaman formal berada di modul tersendiri.

Pisahkan urutan implementasi repository dari urutan penguasaan kompetensi pelajar.

Jalur alternatif seperti Rust boleh dipelajari setelah fondasi programming terpenuhi, sesuai peta prasyarat.

Dilarang menandai sebuah modul selesai hanya berdasarkan keberadaan folder.

---

## 7. PERTAHANKAN SELURUH CAKUPAN MASTER PROMPT SEBELUMNYA

Tidak boleh ada persyaratan lama yang hilang akibat refactoring.

Gabungkan persyaratan berikut ke dalam satu curriculum coverage matrix.

### A. Computer Science

- Hardware dan software.
- CPU, RAM, storage.
- Sistem operasi.
- Proses dan thread.
- Stack dan heap.
- Memory management.
- Compiler dan interpreter.
- Runtime.
- File system.
- Networking.
- Representasi data dan bilangan biner.
- Computer architecture fundamentals.

### B. Programming Fundamentals

- Syntax.
- Semantics.
- Grammar.
- Keyword.
- Identifier.
- Literal.
- Expression.
- Statement.
- Variabel.
- Tipe data.
- Operator.
- Control flow.
- Fungsi.
- Array.
- Object.
- Scope.
- Module.
- Error handling.
- Programming paradigms.
- Procedural, functional, object-oriented, declarative, event-driven, asynchronous, dan concurrent programming.

### C. Logika dan Problem Solving

- Computational thinking.
- Decomposition.
- Abstraction.
- Pattern recognition.
- Algoritma.
- Pseudocode.
- Flowchart.
- Input, process, output.
- Logical reasoning.
- Code tracing.
- Trace table.
- Output prediction.
- Critical thinking.
- Edge cases.
- Problem-solving exercises.

### D. Penguasaan Bahasa

Cakup secara mendalam:

- HTML.
- CSS.
- JavaScript.
- TypeScript.
- SQL.
- Rust.
- Bash dan Shell.
- JSON.
- YAML.
- Markdown.

Sediakan PHP, Python, dan Go sebagai jalur alternatif atau spesialisasi sesuai kebutuhan.

Ajarkan teori, syntax, semantik, model eksekusi, standard library, mekanisme internal, debugging, praktik profesional, keamanan, dan contoh kode sesuai karakteristik masing-masing bahasa.

Jangan memperlakukan HTML, CSS, format data, dan bahasa pemrograman umum seolah memiliki mekanisme yang sama.

### E. Data Structures and Algorithms

- Array.
- Linked list.
- Stack.
- Queue.
- Set.
- Map.
- Hash table.
- Tree.
- Heap.
- Graph.
- Recursion.
- Searching.
- Sorting.
- Binary search.
- Two pointers.
- Sliding window.
- BFS dan DFS.
- Dynamic programming.
- Greedy algorithms.
- Big O, Big Omega, dan Big Theta.
- Time complexity.
- Space complexity.
- Best, average, dan worst case.
- Amortized analysis.
- Benchmarking dan profiling.

### F. Frontend Engineering

- HTML semantik.
- CSS.
- Responsive design.
- Accessibility.
- SEO.
- DOM.
- Browser APIs.
- Browser rendering.
- Event handling.
- JavaScript asynchronous.
- TypeScript.
- React.
- JSX.
- State.
- Props.
- Hooks.
- Routing.
- Tailwind CSS.
- Next.js.
- Frontend testing.
- Frontend performance.
- State management.
- TanStack Query.
- Vue sebagai alternatif.

### G. Backend Engineering

- Node.js.
- HTTP.
- REST API.
- Express.
- NestJS.
- Routing.
- Middleware.
- Validation.
- Authentication.
- Authorization.
- Session.
- Cookies.
- JWT.
- Error handling.
- File uploads.
- Logging.
- Rate limiting.
- Background jobs.
- Caching.
- WebSocket.
- OpenAPI.
- Webhooks.
- API testing.
- Laravel sebagai alternatif.
- GraphQL dan gRPC sebagai pendalaman.

### H. Database Engineering

- SQL dasar sampai lanjutan.
- PostgreSQL.
- ERD.
- Data modeling.
- Normalization.
- Denormalization.
- Constraints.
- Relations.
- Joins.
- CTE.
- Window functions.
- Transactions.
- ACID.
- Isolation levels.
- Deadlocks.
- Indexing.
- Query execution plans.
- EXPLAIN dan EXPLAIN ANALYZE.
- N+1 query problem.
- Connection pooling.
- Pagination.
- Cursor pagination.
- Batch processing.
- Prisma.
- Drizzle.
- Migration.
- Backup dan restore.
- Point-in-time recovery.
- Replication.
- Data retention.
- Data lifecycle.
- Archiving.
- Partitioning.
- Sharding.
- Storage monitoring.
- Capacity planning.
- Database security.
- Pengendalian pertumbuhan data.
- PostgreSQL vacuum, autovacuum, dan table bloat.
- Redis dan MongoDB sebagai teknologi alternatif sesuai kebutuhan.

Ajarkan mengukur dan mengidentifikasi penyebab pertumbuhan data sebelum menerapkan solusi.

Jangan melakukan penghapusan data tanpa mempertimbangkan kebutuhan bisnis, integritas, retensi, backup, dan kewajiban yang berlaku.

### I. Software Engineering

- SDLC.
- Requirements engineering.
- Acceptance criteria.
- User stories.
- Clean code.
- Naming conventions.
- Code structure.
- File structure.
- Project structure.
- Modularization.
- Separation of concerns.
- Cohesion dan coupling.
- Dependency management.
- Refactoring.
- Technical debt.
- Design patterns.
- SOLID.
- KISS.
- DRY.
- YAGNI.
- Anti-overengineering.
- Maintainability.
- Code review.
- Documentation.
- Git dan GitHub.
- Team collaboration.
- Agile, Scrum, dan Kanban.

### J. Testing dan Quality Engineering

- Unit testing.
- Integration testing.
- End-to-end testing.
- Regression testing.
- Contract testing.
- Component testing.
- API testing.
- Accessibility testing.
- Security testing.
- Load testing.
- Stress testing.
- TDD.
- Mocking.
- Test coverage.
- Node.js test runner.
- Vitest.
- Playwright.
- Rust testing.

### K. Software Architecture dan System Design

- Layered architecture.
- Feature-based architecture.
- Modular monolith.
- Clean architecture.
- Hexagonal architecture.
- Domain-driven design.
- Microservices.
- Distributed systems.
- Event-driven architecture.
- Message queues.
- Caching.
- Consistency.
- Reliability.
- Availability.
- Fault tolerance.
- CAP theorem.
- Architecture Decision Records.
- Trade-off analysis.
- Capacity estimation.
- Scalability.

Jelaskan kapan suatu arsitektur dibutuhkan dan kapan merupakan overengineering.

### L. Cybersecurity

- Secure-by-design.
- Defense-in-depth.
- Threat modeling.
- Least privilege.
- Security risk assessment.
- OWASP Top 10.
- OWASP ASVS.
- OWASP API Security.
- XSS.
- CSRF.
- SQL injection.
- SSRF.
- IDOR.
- Broken access control.
- Authentication security.
- Authorization security.
- Password hashing.
- Encryption.
- TLS.
- CSP.
- CORS.
- Secure cookies.
- Secrets management.
- Dependency security.
- Supply chain security.
- Container security.
- Cloud security.
- Incident response.
- Defensive security testing.
- Pertahanan terhadap serangan manusia dan serangan berbantuan AI.

Seluruh demonstrasi keamanan wajib dilakukan pada lingkungan lokal, terisolasi, atau sistem yang secara eksplisit diizinkan.

Jangan mengklaim keamanan absolut.

### M. Performance dan Scalability

- CPU bottleneck.
- Memory bottleneck.
- Network bottleneck.
- Disk I/O.
- Memory leaks.
- Garbage collection.
- Benchmarking.
- Profiling.
- Latency.
- Throughput.
- Concurrency.
- Load testing.
- Database performance.
- Frontend performance.
- Backend performance.
- Vertical scaling.
- Horizontal scaling.
- Resource optimization.
- Infrastructure cost.
- Capacity planning.

Ajarkan optimasi berdasarkan pengukuran dan bukti.

### N. Infrastructure, DevOps, dan Cloud

- Linux.
- Shell.
- Filesystem.
- Permissions.
- Process management.
- IP.
- Subnets.
- DNS.
- DHCP.
- TCP.
- UDP.
- Ports.
- HTTP.
- HTTPS.
- TLS.
- SSH.
- NAT.
- Firewall.
- Server.
- Reverse proxy.
- Nginx.
- Load balancer.
- Docker.
- Docker Compose.
- CI/CD.
- GitHub Actions.
- Cloud compute.
- Cloud storage.
- Cloud networking.
- IAM.
- Terraform.
- Kubernetes setelah prasyarat.
- Deployment.
- Rollback.
- Monitoring.
- Logging.
- Metrics.
- Tracing.
- Observability.
- Alerting.
- Backup.
- Disaster recovery.
- Production troubleshooting.
- Cloud cost management.

### O. Rust dan Systems Programming

- Rust syntax.
- Cargo.
- Ownership.
- Borrowing.
- References.
- Lifetimes.
- Mutability.
- Struct.
- Enum.
- Pattern matching.
- Option.
- Result.
- Traits.
- Generics.
- Collections.
- Iterators.
- Closures.
- Smart pointers.
- Memory allocation.
- Threads.
- Concurrency.
- Parallelism.
- Async.
- Futures.
- Tokio.
- Axum.
- Serde.
- SQLx.
- Tonic.
- Tracing.
- Criterion.
- Macros.
- Unsafe Rust.
- FFI.
- WebAssembly.
- Compiler diagnostics.
- Systems programming.
- Cargo test.
- Clippy.
- Rustfmt.

### P. AI Engineering dan AI Security

- AI dan machine learning fundamentals.
- Large language models.
- Tokens.
- Context windows.
- Embeddings.
- Vector search.
- Vector databases.
- Structured outputs.
- Tool calling.
- Function calling.
- RAG.
- Agents.
- Agent orchestration.
- Human-in-the-loop.
- Evaluation.
- Hallucination.
- Reliability.
- Cost dan latency optimization.
- Prompt injection.
- Indirect prompt injection.
- Data leakage.
- Excessive agency.
- Tool permission boundaries.
- Retrieval security.
- RAG poisoning awareness.
- AI sandboxing.
- AI threat modeling.
- Authorized defensive AI security evaluation.

### Q. Professional Career

- Frontend developer.
- Backend developer.
- Full-stack developer.
- Software engineer.
- Rust developer.
- Systems engineer.
- DevOps engineer.
- Cloud engineer.
- Security engineer.
- AI engineer.
- QA engineer.
- Database engineer.
- Analisis lowongan.
- Skill mapping.
- Technical English.
- GitHub portfolio.
- CV.
- Technical interview.
- Coding interview.
- System design interview.
- Behavioral interview.
- Take-home assignment.
- Code review simulation.
- Debugging simulation.
- Client requirements.
- Estimation.
- Technical communication.
- Professional project delivery.

Cakupan ini merupakan batas kurikulum minimum yang terdefinisi, bukan klaim bahwa semua teknologi di dunia dapat dicakup.

Jika spesifikasi terdahulu masih tersedia, audit juga persyaratan tambahan yang terdapat di dalamnya.

---

## 8. WAJIB MENGAJARKAN CARA MEMBACA KODE

Ini merupakan prioritas tinggi.

Pelajar saat ini belum bisa membaca dan memahami kode.

Setiap konsep programming harus mengajarkan:

1. Arti setiap keyword baru.
2. Arti setiap simbol baru.
3. Alasan syntax ditulis dengan bentuk tertentu.
4. Cara menerjemahkan kode menjadi bahasa manusia.
5. Cara mengidentifikasi nilai.
6. Cara mengetahui perubahan nilai.
7. Cara menelusuri urutan eksekusi.
8. Cara membuat trace table.
9. Cara memprediksi output.
10. Cara menemukan kesalahan.
11. Cara mengubah kode.
12. Cara membuat ulang program dari file kosong.

Contoh:

```javascript
let score = 10;
score = score + 5;
console.log(score);
```

Jelaskan bagaimana setiap baris bekerja, mengapa nilai berubah, bagaimana bagian kanan assignment dievaluasi, dan mengapa output yang muncul adalah 15.

Jangan hanya menampilkan kode dan hasil akhir.

Ajarkan proses berpikir manusia sebelum menulis kode.

Gunakan pendekatan:

UNDERSTAND → READ → TRACE → PREDICT → WRITE → RUN → DEBUG → TEST → EXPLAIN

---

## 9. WAJIB MENGAJARKAN TEORI BAHASA DAN FRAMEWORK

Jangan hanya mengajarkan cara menggunakan teknologi.

Untuk setiap bahasa atau framework, jelaskan:

- Apa itu teknologi tersebut.
- Masalah yang diselesaikan.
- Prasyarat.
- Syntax.
- Semantics.
- Cara kerja.
- Execution flow.
- Struktur kode.
- Struktur proyek.
- Mekanisme internal yang relevan.
- Contoh implementasi.
- Error handling.
- Testing.
- Debugging.
- Security.
- Performance.
- Maintainability.
- Kelebihan dan keterbatasan.
- Kapan digunakan.
- Kapan tidak diperlukan.

Ajarkan konsep sebelum abstraksi.

DOM sebelum React.
CSS sebelum Tailwind.
React sebelum Next.js.
HTTP sebelum Express.
SQL sebelum ORM.
Ownership sebelum framework Rust.
Operating system dan process sebelum Docker.
Container sebelum Kubernetes.

Jangan memperkenalkan framework hanya karena populer.

---

## 10. WAJIB ADA CODING MANDIRI

Setiap modul yang dapat dipraktikkan harus menyediakan source code nyata.

Bukan hanya Markdown.

Sediakan:

- Contoh runnable.
- Latihan membaca kode.
- Prediksi output.
- Latihan terbimbing.
- Latihan mandiri.
- Debugging.
- Tantangan.
- Pengujian sesuai kebutuhan.
- Evaluasi.
- Proyek penerapan.

Latihan mandiri harus memiliki problem statement, input, expected output, requirements, constraints, acceptance criteria, dan starter code yang sesuai tingkat kemampuan.

Jangan mengisi jawaban mandiri secara otomatis.

Jangan menempatkan solusi lengkap di file latihan.

Pisahkan solusi acuan dari pekerjaan pelajar.

Jangan mengubah test untuk meloloskan implementasi yang salah.

Pertahankan metode bantuan bertingkat:

1. Penjelasan konsep.
2. Petunjuk logika.
3. Pseudocode.
4. Potongan kode terbatas.
5. Pembahasan solusi lengkap setelah percobaan atau permintaan eksplisit.

Simpan aturan ini dalam AGENTS.md.

---

## 11. RISET DAN REFERENSI

Pertahankan seluruh persyaratan riset sebelumnya.

Gunakan sumber resmi seperti:

- MDN.
- WHATWG.
- W3C.
- ECMAScript specification.
- Node.js documentation.
- TypeScript Handbook.
- React documentation.
- Next.js documentation.
- Express documentation.
- PostgreSQL documentation.
- Rust Book.
- Rust by Example.
- Dokumentasi resmi framework.
- Git dan GitHub documentation.
- Docker documentation.
- OWASP.
- NIST.
- Dokumentasi resmi AI provider.

Gunakan roadmap.sh sebagai salah satu pemeriksaan cakupan kurikulum.

Jangan menjadikan roadmap.sh sebagai satu-satunya sumber pembelajaran.

Catat URL, versi, tanggal akses, relevansi, dan status verifikasi.

Hormati lisensi, hak cipta, robots.txt, ketentuan penggunaan, dan batas akses.

Jangan mengarang hasil riset atau mengklaim sudah membaca sumber yang tidak dapat diakses.

Buat materi orisinal dalam Bahasa Indonesia.

---

## 12. IMPLEMENTATION COMPLETION MATRIX

Buat dan pelihara satu matriks cakupan internal.

Untuk setiap topik, catat:

- ID.
- Nomor modul.
- Nama topik.
- Prasyarat.
- Lokasi file.
- Status teori.
- Status contoh kode.
- Status penjelasan syntax.
- Status penjelasan logika.
- Status coding mandiri.
- Status debugging.
- Status testing.
- Status evaluasi.
- Status referensi.
- Status verifikasi.
- Pekerjaan yang tersisa.

Gunakan status yang jelas:

- NOT_STARTED.
- IN_PROGRESS.
- IMPLEMENTED.
- VERIFIED.
- BLOCKED.

VERIFIED hanya boleh digunakan setelah pemeriksaan yang relevan benar-benar dijalankan.

Jangan menganggap jumlah folder atau file sebagai persentase penyelesaian.

Bedakan penyelesaian pembangunan akademi dengan progres penguasaan pelajar.

Folder yang belum diimplementasikan tidak boleh ditampilkan sebagai pelajaran yang siap digunakan.

---

## 13. SISTEM PENGERJAAN BERKELANJUTAN

Tugas ini adalah proyek pembangunan kurikulum yang besar.

Jangan berhenti secara sukarela hanya setelah membuat beberapa modul awal atau melengkapi struktur.

Selama kapasitas eksekusi masih tersedia, lanjutkan ke pekerjaan berikutnya berdasarkan urutan dan prasyarat.

Jangan berpindah-pindah topik tanpa alasan.

Apabila kapasitas sesi, context window, akses jaringan, atau lingkungan pengujian tidak memungkinkan menyelesaikan semuanya:

1. Simpan checkpoint.
2. Catat modul yang terakhir dikerjakan.
3. Catat hasil validasi terakhir.
4. Catat pekerjaan yang belum selesai.
5. Tentukan file dan topik berikutnya secara spesifik.
6. Catat blocker secara jujur.
7. Perbarui BUILD-STATUS.md.
8. Perbarui coverage matrix.
9. Simpan instruksi kelanjutan dalam NEXT-ACTION.md.

Ketika sesi berikutnya dimulai, baca checkpoint tersebut dan lanjutkan dari pekerjaan yang belum selesai.

Jangan memulai dari awal.

Jangan menghasilkan duplikasi.

Jangan mengklaim bisa melanjutkan sendiri setelah sesi berakhir.

Jangan menyatakan seluruh akademi selesai apabila masih terdapat status NOT_STARTED, IN_PROGRESS, atau BLOCKED yang relevan dengan cakupan wajib.

---

## 14. AUTOMATED VALIDATION

Bangun atau perbaiki validator repository yang dapat memeriksa:

- Konsistensi nomor folder.
- Modul yang belum tersedia.
- Folder pembelajaran kosong.
- Placeholder.
- Missing files.
- Broken links.
- Broken imports.
- Missing exercises.
- Missing code examples.
- Missing assessment.
- Ketidaksesuaian coverage matrix.
- Prasyarat yang tidak valid.
- Duplikasi navigasi.
- Kesalahan syntax.
- Pengujian yang tidak dapat dijalankan.

Pemeriksaan harus berbasis isi dan fungsi, bukan hanya nama file.

Jalankan contoh kode yang aman dan dapat dijalankan.

Uji solusi acuan pada lingkungan terpisah tanpa menimpa latihan pelajar.

Starter code yang belum dikerjakan boleh menghasilkan test failure yang memang dirancang sebagai bagian latihan. Bedakan kegagalan tersebut dari kerusakan infrastruktur akademi.

Gunakan validator yang sederhana dan tidak overengineered.

---

## 15. DEFINITION OF DONE

Repository hanya boleh dinyatakan lengkap untuk cakupan wajib apabila:

- Seluruh modul utama tersedia secara berurutan.
- Tidak ada nomor pembelajaran yang terlewat tanpa penjelasan.
- Tidak ada folder pembelajaran kosong yang ditampilkan sebagai materi siap pakai.
- Tidak ada placeholder yang dianggap sebagai materi selesai.
- Seluruh spesifikasi sebelumnya dapat ditelusuri.
- Materi teori tersedia.
- Penjelasan bahasa dan syntax tersedia.
- Contoh kode tersedia.
- Penjelasan logika tersedia.
- Latihan membaca kode tersedia.
- Latihan prediksi output tersedia.
- Coding mandiri tersedia.
- Debugging tersedia.
- Testing tersedia sesuai kebutuhan.
- Evaluasi tersedia.
- Referensi tersedia.
- Navigasi konsisten.
- Proyek sesuai prasyarat.
- Seluruh validator yang relevan telah dijalankan.
- Blocker dan bagian yang belum diverifikasi dilaporkan dengan jujur.

Jangan menganggap repository lengkap hanya karena banyak file telah dihasilkan.

---

## 16. FINAL HANDOVER

Pada akhir setiap sesi, berikan laporan singkat dalam Bahasa Indonesia:

1. Modul yang sudah tersedia.
2. Modul yang benar-benar lengkap.
3. Modul yang sudah diverifikasi.
4. Modul yang masih belum selesai.
5. Folder dan materi yang diperbaiki.
6. Pengujian yang dijalankan.
7. Hasil pengujian.
8. Blocker jika ada.
9. Tindakan berikutnya yang paling spesifik.
10. Satu file yang harus dibuka pelajar saat mulai belajar.

Jangan memberikan klaim penyelesaian yang tidak didukung bukti.

---

# FINAL EXECUTION INSTRUCTION

Sekarang lakukan audit terhadap repository belajar-programming yang sedang terbuka.

Perbaiki struktur yang tidak selaras.

Satukan teori, contoh kode, praktikum, debugging, dan evaluasi berdasarkan topiknya.

Selesaikan modul secara berurutan.

Pertahankan seluruh cakupan Master Prompt sebelumnya.

Jangan menghilangkan materi yang sudah dibuat.

Jangan membuat folder kosong untuk sekadar melengkapi penomoran.

Jangan hanya membuat perencanaan.

Lakukan implementasi nyata, jalankan validasi, simpan checkpoint, dan dokumentasikan pekerjaan yang tersisa.

Prioritas utama adalah kelengkapan kurikulum, kedalaman pengajaran, coding mandiri, konsistensi struktur, dan pengalaman belajar yang tidak membingungkan pemula.

MULAI AUDIT DAN IMPLEMENTASI SEKARANG.
