# Audit struktur dan kurikulum

## Audit kepatuhan dan instruksi 8 Desember 2026

Lampiran **AGENTS.md Compliance and Pedagogical Quality Enforcement**, SHA-256 `9f5f26def118244d44d57f63961291a03d4dc900dee0ae31715f62b1a869888c`, memperluas penegakan ke seluruh kurikulum. Cakupan refaktor tetap semua 141 sesi serta pendamping dan proyek. Sesi patokan tidak menjadi batas pekerjaan. [Matriks A–H](CAKUPAN.md#audit-kepatuhan-seluruh-sesi-ah) menyimpan review isi setiap sesi dengan bukti, kekurangan dan tindakan. Status belum terpenuhi tidak disamarkan sebagai VERIFIED.

### Pemeriksaan sumber instruksi

| Sumber atau pemeriksaan | Yang dapat dibuktikan pada sesi ini | Batas verifikasi |
| --- | --- | --- |
| Cwd chat | Konteks awal menunjuk folder Codex `files-mentioned-by-the-user-belajar`. | Memilih workdir pada perintah shell tidak membuktikan cwd pemuatan instruksi chat berubah. |
| Root pekerjaan | `pwd` dan `git rev-parse --show-toplevel` pada perintah pekerjaan sama-sama menunjuk `/Users/macbookpro/Documents/belajar-programming`. Branch main, 16 berkas perubahan sebelumnya dipertahankan. | Perubahan lokal sebelumnya tidak dibersihkan atau di-reset. |
| Instruksi terlihat dalam pesan | Aturan penasihat jujur diberikan pengguna dalam konteks chat; lampiran terbaru dinyatakan sebagai permintaan. | Ini bukti instruksi pada konteks percakapan, tidak membuktikan suatu file dimuat otomatis. |
| Global | `/Users/macbookpro/.codex/AGENTS.md` tersedia dan dibaca manual. Tidak ditemukan AGENTS.override.md global pada lokasi yang diperiksa. | Isi yang tersedia dan aturan yang terlihat dalam chat dibedakan dari log rantai pemuatan otomatis. |
| Proyek | AGENTS.md tersedia, dibaca penuh secara manual, awalnya 31.482 byte. Tidak ditemukan override pada ancestor target/ancestor cwd yang diperiksa atau instruksi bersarang pada sumber proyek. | Tidak ada log startup yang membuktikan seluruh AGENTS proyek di luar cwd chat telah dimuat otomatis. Pembacaan manual digunakan agar persyaratan tetap diterapkan. |
| Konfigurasi | config.toml global dapat dibaca. Tidak ada kunci project_doc_max_bytes, project_doc_fallback_filenames atau developer_instructions pada pencarian kunci relevan. Shell CODEX_HOME tidak disetel. | Ini bukan dump semua konfigurasi efektif aplikasi, profil, kebijakan terkelola atau flag startup. Konfigurasi global tidak diubah. |
| Batas ukuran | Panduan resmi menyebut batas bawaan project_doc_max_bytes 32KiB. AGENTS proyek awal 31.482 byte mendekati batas itu dan kini dikonsolidasikan menjadi sekitar 13 KiB. | Angka bawaan dokumentasi tidak membuktikan batas efektif atau bahwa file sebelumnya terpotong dalam chat ini. |
| Dokumen kerja | Tim membaca AGENTS penuh, MASTER S1–S4 serta tambahan, PETA, CAKUPAN, BUILD-STATUS, NEXT-ACTION dan empat template. Reviewer fondasi membaca CAKUPAN penuh 685 baris. | Dokumen dibaca sebagai sumber kerja manual; tidak disebut semuanya otomatis menjadi system/developer instructions. |

Aturan pemilihan AGENTS/override dan batas ukuran dibandingkan dengan [panduan resmi](https://learn.chatgpt.com/docs/agent-configuration/agents-md), diakses 8 Desember 2026. Konsolidasi menempatkan aturan pemula dan kelulusan di awal AGENTS, mempertahankan bahasa, teori, syntax/semantik, tutorial, PRIMM, kemandirian, perlindungan karya, proyek, urutan, verifikasi, keamanan, anti-overengineering dan checkpoint. Detail kompetensi dirujuk ke MASTER yang sudah mencakupnya. Reviewer terpisah membandingkan aturan sebelum/sesudah serta cakupan MASTER/matriks dan tidak menemukan pengurangan kompetensi. Penegasan rentang siap berurutan serta penggunaan instalasi yang sudah memenuhi versi dipertahankan setelah review.

### Cakupan review isi dan batasnya

Tiga reviewer yang terpisah dari penulis membaca **52 teori01–07, 40 teori08–18 dan49 teori19–29**, sehingga seluruh 141 sesi manifest tercakup tanpa ID hilang/ganda. Mereka juga membaca panduan, Mini/Final Project serta pendamping yang relevan. Review fondasi mencakup seluruh teori dan proyek fondasi yang dirinci; seluruh starter/test dari semua14sesi05 dan14sesi06 belum diaudit ulang secara exhaustif. Review web mencakup semua40teori,11panduan beserta proyek, SDLC, PRINSIP, STRUKTUR-KODE, PATTERN, PILIHAN-DESAIN, ATRIBUT-KUALITAS, diagnosis pertumbuhan dan ProyekF. Review lanjutan mencakup49teori, empat TUTORIAL spesialisasi,11panduan,22proyek, PENCEGAHAN, LARAVEL-RESMI dan lima dokumen progres. Source test diperiksa menurut kebutuhan artefak; ini belum audit penuh seluruh dependency/source implementasi.

Review lanjutan telah menyimpan laporannya sebelum giliran reviewer terhenti karena batas pemakaian layanan. Seluruh49baris tersedia dan diintegrasikan, sehingga tidak ada hasil yang dikarang dari pesan kegagalan itu. Review teks/kode tidak menjalankan seluruh runtime, tidak mengamati semua GUI dan belum merupakan uji pemula manusia. Penulis menjalankan contoh serta kontrol yang disebut pada BUILD-STATUS di direktori sementara. Keempat sumber MASTER lama dan pekerjaan pelajar tetap dilindungi.

### Temuan dan perbaikan nyata

- Teori proses/memori02.02, operator03.05, kondisi03.06, for03.07 dan while03.08 mendapat authoring bertahap. Perbaikan awal01/02 serta03.01–03.04 menutup ambiguitas ganti/tambah file dan membedakan latihan terbimbing/mandiri. Review setelah authoring memberi temuan yang kemudian diperbaiki; rincian gate mengikuti status pembangunan.
- Banyak sesi lain masih memadatkan konsep dan menggunakan instruksi inline. Sesi08–29 tetap menjadi scope refaktor dan tercatat per ID, bukan dianggap selesai karena memiliki contoh.
- Pengujian HTML/CSS/React/arsitektur dan sejumlah lab memeriksa acuan. Pemeriksaan itu tetap sah dalam lingkup contoh. Tes karya yang memang sudah ada pada10.01,11.01,13.01 serta kontrak lain dipertahankan. Perbaikan Gate G mengikuti artefak yang sebenarnya, tidak memaksa satu runner baru ke seluruh pemula.
- Cacat teknis lokal05.09 membandingkan metode yang tidak tersedia pada Shelf, rubrik Final Project20 mempunyai maksimum tidak konsisten, dan variasi cosine25.02 memakai pembagi yang tidak mengikuti panjang dokumen. Ketiganya dikoreksi sebagai perbaikan lintas materi yang spesifik. Ini pengecualian urutan untuk menutup cacat yang sudah ditemukan, bukan pembukaan refaktor modul lanjutan atau klaim modul itu selesai.
- Pernyataan status lama M11/M13/M18/M21/M24 dan alat build/Git diselaraskan dengan bukti teknis yang lebih baru. Bukti lama diberi tanggal/lingkup, sedangkan kesenjangan kedalaman tetap terbuka.
- Validator diperluas untuk memastikan setiap sesi mempunyai satu rekaman A–H yang cocok dengan ID, urutan dan path. Mode kelengkapan juga menolak gate terbuka. Review independen menerima data 141 baris serta menolak kontrol hilang/ganda/path salah/status tak dikenal. Teks bukti kosong ditolak, tetapi satu karakter masih lolos secara metadata, sehingga kelulusannya tidak dianggap membuktikan kebenaran isi.


## Audit kedalaman teori 8 Desember 2026

Basis pemeriksaan adalah commit `e69d010eab6afd69ad6873fff021f0bfbe5d9784`, lampiran **Deep Theory and Pedagogical Quality Refactor**, AGENTS.md, manifest dan isi berkas terbaru. SHA lampiran dicatat pada [spesifikasi](MASTER-SPECIFICATION.md#pendalaman-teori-dan-kualitas-pedagogis). Pemeriksaan ini membaca semua lokasi temuan di bawah dan memusatkan implementasi awal pada patokan 03.03, kemudian 03.01–03.04. Keberadaan contoh atau status VERIFIED lama tidak dipakai untuk menyatakan teori sudah cukup dalam.

| Temuan yang diperiksa | Keadaan aktual dan dampak | Tindakan pada tahap ini |
| --- | --- | --- |
| [03.02 · tipe](../03-javascript-dasar/02-nilai-dan-tipe/TEORI.md) | String, number, Boolean, null dan undefined sebelumnya dirangkai cepat dalam satu contoh enam baris. | Pisahkan menjadi tahap bernomor, eksperimen tiap nilai, pemeriksaan typeof, jeda pemahaman, diagnosis dan transfer. Seluruh cakupan dipertahankan. |
| [03.03 · variabel](../03-javascript-dasar/03-variabel/TEORI.md) | Contoh stok dan praktikum kursi sudah ada. Aturan nama, deklarasi tanpa nilai, pembacaan dini dan perbedaan deklarasi/assignment kurang terurai. | Jadikan patokan melalui 10 subbab, kode bertahap, jejak nilai, perbandingan let/const, gejala terpisah, dan review empat dataset. |
| [08.01 · HTML](../08-html/01-dokumen/TEORI.md) | Satu tutorial memuat doctype, struktur, atribut, metadata, semantik, DOM dan pemulihan parsing. Hanya satu blok HTML kecil menjadi demonstrasi. | Masih terbuka. Pecah tahap dalam berkas yang sama, mulai tag/elemen/teks, penyarangan, dokumen, lalu metadata dan semantik. DOM serta parsing mendapat percobaan tersendiri sesudah struktur dipahami. |
| [09.01 · CSS](../09-css/01-cascade/TEORI.md) | Tutorial paragraf memperkenalkan kelas, inheritance, specificity, origin, layer dan pseudo-class dengan cepat. Tidak ada blok CSS bertahap. | Masih terbuka. Mulai selector, property dan value, hubungan stylesheet, konflik dua aturan, lalu faktor cascade satu per tahap. |
| [09.02 · layout](../09-css/02-layout/TEORI.md) | Box Model, Flexbox, Grid, position, repeat dan minmax bercampur dalam 27 baris. Rumus ukuran sudah berguna, tetapi tahap membuatnya belum cukup. | Masih terbuka. Pisahkan unit, padding, border, margin, box-sizing, normal flow dan display sebelum Flexbox, Grid dan positioning. Ajarkan fr, repeat dan minmax saat diperlukan. |
| [12.01 · React](../12-frontend-engineering/01-reaktivitas/TEORI.md) | Prasyarat TS/browser tercantum. Tutorial masih meminta komponen yang menggabungkan TSX, props, destructuring, state, input, map dan key. | Masih terbuka. Mulai komponen statis serta render, baru props dan variasi, state dan event, controlled input, kemudian daftar/key. |
| [Prinsip](../16-software-engineering/02-refactoring/PRINSIP.md) | Prinsip tercantum, dan adapter daftar/indeks sudah memiliki tiga tes. Banyak prinsip lain masih berupa paragraf atau potongan kode. | Pertahankan adapter teruji. Tutorial masalah-kode awal-perbaikan-kode akhir-tes-trade-off masih perlu dibuat untuk setiap prinsip yang belum memilikinya. |
| [Pattern](../18-software-architecture/03-keputusan-desain/PATTERN.md) | Timeout, retry dan circuit breaker sudah punya fixture serta enam tes. Creational dan sejumlah behavioral/data access masih berupa rancangan. | Pertahankan fixture keandalan. Factory, Builder, Observer, Command, State, Repository dan Data Mapper memerlukan demonstrasi bertahap runnable. |
| [23.02 · Rust](../23-rust-engineering/02-ownership/TEORI.md) | Ownership, move, Copy, clone, reference, borrow dan lifetime diperkenalkan terlalu rapat. Ada contoh crate tetapi belum satu tujuan per tahap. | Masih terbuka. Pisahkan delapan konsep, sertakan diagnostic compiler serta perbaikan dengan biaya berbeda. |
| [Tes keluaran](scripts/uji-keluaran-pelajar.mjs) | Pemeriksa membandingkan stdout dataset contoh. Kontrol yang hanya mencetak enam nilai tetap juga lulus tes 03.03. | Label tes diperjelas. Materi 03.01–03.04 meminta review source dan penalaran. Praktikum 03.03 menambahkan empat dataset. Tidak memasang parser/runner baru pada pelajaran pemula. |

Saat mengikuti urutan awal, [03.01](../03-javascript-dasar/01-halo-dunia/TEORI.md) masih kurang membedah console.log dan dua jenis kegagalan. Berkas diagnosis yang sudah diperbaiki dipertahankan. Reproduksi error ditaruh sebagai kode yang dibuat pada salinan. [03.04](../03-javascript-dasar/04-konversi-tipe/TEORI.md) masih menggabungkan Number, String, NaN dan panggilan bertingkat dalam instruksi padat. Keduanya kini memiliki tahap kecil, code block, prediksi dan variasi.

Batas audit perlu dibaca secara jelas. Peninjauan prasyarat dan eksekusi dilakukan oleh editor materi. Belum ada observasi baru seorang absolute beginner mengikuti seluruh patokan tanpa bantuan. Kemampuan pelajar tidak dinilai ulang dari hasil kontrol. Berkas kerja dan empat checklist lama dipertahankan. Bukti eksekusi dicatat pada [status pembangunan](BUILD-STATUS.md), dan [03.05](../03-javascript-dasar/05-operator/TEORI.md) menjadi titik berikutnya.

## Audit penyempurnaan 6 Desember 2026

Basis audit adalah `73030f5`, lampiran baru, naskah riwayat S1–S4 pada [spesifikasi utama](MASTER-SPECIFICATION.md), [peta](PETA-KURIKULUM.md), [matriks](CAKUPAN.md), template, dan pelajaran aktif. Inventaris membandingkan manifest sesi, jalur belajar, keberadaan contoh dan pengujian, serta sampel isi pada fondasi, software engineering, kualitas, operasi, dan capstone. Matriks mencatat kesenjangan yang ditemukan. Kedalaman tiap tutorial lama masih perlu diperiksa menurut urutan belajar.

| Temuan | Bukti yang diperiksa | Tindakan |
| --- | --- | --- |
| Sesi variabel punya contoh yang bekerja, sementara tes lama mengarah ke `latihan.mjs`. | [Sesi 03.03](../03-javascript-dasar/03-variabel/TEORI.md), manifest, dan kontrak tes sebelumnya. | Pertahankan contoh dan latihan lama. Tambahkan teori, jejak dan PRIMM, serta [praktikum baru](../03-javascript-dasar/03-variabel/PRAKTIKUM.md) yang menguji berkas `.js` pelajar. |
| Orientasi sudah mengajarkan satu instruksi, lalu membutuhkan model eksekusi dan penerimaan yang lebih jelas. | [Program pertama](../01-orientasi/02-program-pertama.md) dan [proyek penutup](../01-orientasi/05-final-project.md). | Jelaskan proses dari editor sampai terminal, kasus normal, tepi, diagnosis, dan kebutuhan proyek. |
| Kebutuhan, refactoring, kualitas, dan operasi tersedia di beberapa modul. | Sesi 16.01–16.03, 17.01–17.03, 28.01 dan 28.03. | Hubungkan ke peta SDLC. Catat kebutuhan bab kelayakan, perbandingan proses, pemeliharaan, dan penghentian layanan sebelum status penuh. |
| Berkas lokal menunjukkan aktivitas pelajar. | Ada perubahan contoh proses, berkas percobaan yang belum dilacak, dan `AGENTS.md` hilang dari salinan kerja. | Pulihkan `AGENTS.md` dari Git untuk memenuhi lampiran. Pertahankan byte berkas pelajar dan perubahan contoh proses. |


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
