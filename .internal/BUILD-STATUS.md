# Status pembangunan

## Penegakan seluruh kurikulum · 8 Desember 2026

[Permintaan penegakan](MASTER-SPECIFICATION.md#penegakan-kepatuhan-seluruh-kurikulum) berlaku untuk seluruh 141 sesi dan seluruh pendamping/proyek sesuai spesifikasi. [Audit instruksi](AUDIT.md#audit-kepatuhan-dan-instruksi-8-desember-2026) mencatat cwd, root, sumber manual/terlihat, override, ukuran, batas verifikasi serta konsolidasi. AGENTS berkurang dari 31.482menjadi13.103 byte melalui peringkasan aturan berulang dan rujukan kompetensi ke MASTER. Reviewer terpisah tidak menemukan pengurangan cakupan; konfigurasi global tidak diubah.

### Review yang benar-benar mencakup seluruh sesi

Tiga reviewer independen dari penulis membaca 52teori01–07,40teori08–18 dan 49teori19–29. Gabungan ID dibandingkan dengan manifest dan menghasilkan **141 ID unik, tanpa sesi hilang/ganda**. [Matriks A–H](CAKUPAN.md#audit-kepatuhan-seluruh-sesi-ah) menyimpan bukti isi, lokasi, kekurangan dan tindakan per sesi. Semua gate terbuka tetap tercatat. Review ini tidak menjalankan seluruh runtime lab dan belum mengobservasi pemula manusia.

### Implementasi isi pada tahap ini

| Lokasi | Kekurangan awal dan perbaikan nyata |
| --- | --- |
| [Program pertama](../01-orientasi/02-program-pertama.md), [Markdown](../01-orientasi/markdown-jurnal.md), [02.01](../02-komputer-dan-terminal/01-file-dan-terminal/TEORI.md) | Tahap console.log(), sumber fence Markdown dan pindah folder sesi hanya inline/ambigu. Ditambahkan code block, contoh Markdown mentah, cd menuju sesi serta kembali ke akar. |
| [02.02 proses/memori](../02-komputer-dan-terminal/02-proses-dan-memori/TEORI.md) | Proses/thread dan lapisan memori terlalu rapat. Kini sembilan subbab, program bertumbuh dari satu ke empat baris, akses process dijabarkan, batas pengukuran, Activity Monitor disiapkan lebih dulu, serta tugas mandiri lima baris dengan kebutuhan berbeda. |
| [03.01–03.04](../03-javascript-dasar/00-panduan.md) | Review menemukan tahap yang ambigu apakah mengganti/menambah isi, cetak kedua tertukar dengan komentar, serta assignment belum wajib dibuktikan. Instruksi diperjelas, diagnosis bernama dan versi assignment wajib ditambahkan tanpa menimpa checklist lama. |
| [03.05 operator](../03-javascript-dasar/05-operator/TEORI.md) | Satu paragraf memperkenalkan banyak operator. Kini 12 subbab dan tiga bagian logika, code block tiap konsep, contoh bertahap, perbandingan rumus bisnis, batas, short-circuit, diagnosis dan variasi dengan file/data yang jelas. |
| [03.06 kondisi](../03-javascript-dasar/06-kondisi/TEORI.md) | Rantai if/else ditulis inline. Kini 10 subbab dari satu if sampai urutan, dua if terpisah, truthiness, scope, assignment vs perbandingan dan tabel suhu. |
| [03.07 for](../03-javascript-dasar/07-perulangan-for/TEORI.md) | Penghitung/akumulator digabung sebelum urutannya terlihat. Kini sembilan subbab, init-kondisi-badan-pembaruan, pengujian gagal, nol putaran, deklarasi/cetak, off-by-one, scope dan debugger dengan keadaan file yang dipulihkan dahulu. |
| [03.08 while](../03-javascript-dasar/08-perulangan-while/TEORI.md) dan [Mini Project](../03-javascript-dasar/08-perulangan-while/03-mini-project-stok.md) | While/break/continue bercampur. Kini delapan subbab, do...while pada file sendiri, jejak kemajuan, tugas wadah serta Mini Project dengan lima kasus termasuk stok sudah melampaui target, tonggak, dokumentasi dan rubrik. |
| [03.09 fungsi](../03-javascript-dasar/09-fungsi/TEORI.md) | Parameter/argumen/return/scope dikumpulkan dalam tutorial padat. Kini 10 subbab dari deklarasi tanpa output sampai panggilan, masukan, hasil return, efek cetak, ASI, scope dan frame debugger. Tugas luas memakai hasil return dan transfer memberi keputusan Boolean anggaran. |
| [05.09](../05-javascript-lanjutan/09-class-dan-prototipe/TEORI.md), [rubrik 20](../20-performance-dan-scalability/05-final-project.md), [cosine 25.02](../25-ai-engineering/02-retrieval/TEORI.md) | Perbaikan lokal atas cacat yang ditemukan review: nama metode Shelf vs StockCounter dan true dari undefined, maksimum enam dimensi rubrik, serta dua norma cosine dan kasus vektor nol. Ini bukan refaktor mendalam penuh ketiga sesi lanjutan. |

### Pengujian aktual dan batasnya

Node.js **24.11.1** menjalankan **144 pemeriksaan baru** di direktori sementara, terdiri dari 37 kontrol operator/proses,59 kontrol kondisi/for/koreksi lintas/kontrak,21 kontrol while/proyek/kontrak dan 27 kontrol fungsi. Tahap tambahan digabung sesuai urutan, sedangkan blok pengganti dijalankan pada berkas kosong. Error yang disengaja serta kontrak berkas absen/salah gagal sesuai harapan. Tidak ada solusi kontrol disimpan pada jalur pelajar.

Kontrol cosine menguji dokumen `[1,0]`, `[0,1]`, `[1,1]`, dokumen nol serta kueri nol dengan toleransi 1e-12. Kontrol prototipe menunjukkan takeOne berbagi fungsi sedangkan take pada Shelf tidak tersedia. Kasus stok/carton mencakup stok 14target12 yang tidak menambah karton. Pada fungsi, kontrol cetak jawaban tetap lulus stdout, tetapi pemanggilan calculateArea dengan argumen baru gagal jika fungsi tidak didefinisikan. Batas pemeriksa stdout ditunjukkan, tidak ditutupi.

Reviewer terpisah menemukan dan membaca ulang penutup masalah file, bentuk tugas, scope diagnosis, pemulihan program sebelum debugger, serta urutan frame/parameter. Review 08–18 juga memeriksa parser metadata A–H di memori: dataset aktual diterima, kontrol hilang/ganda/path salah/status tak dikenal ditolak, sedangkan satu karakter bukti tetap diterima. Ini memperlihatkan bahwa integritas metadata tidak membuktikan kebenaran uraian. Isi tetap dinilai melalui pembacaan.

`npm test` lulus dengan 63 contoh, pemeriksaan tautan lokal, struktur 78 lab dan regresi ProyekF. Validator kini juga mencocokkan 141 rekaman A–H dengan manifest. Pada pemeriksaan antara, tautan heading audit yang belum disimpan sempat gagal; heading kemudian ditambahkan dan pemeriksaan berikutnya lulus.

`npm run test:kelengkapan` keluar dengan kode 1. Pemeriksaan terkini melaporkan **135 sesi masih memiliki gate terbuka**, selain **Modul 22 dan 27 IN_PROGRESS secara teknis**. Kelulusan reguler tidak dipakai untuk menyatakan kurikulum selesai. Penetapan akhir gate pada sesi yang diperdalam, pengoperasian GUI serta uji keterikutan manusia belum diganti dengan keluaran kontrol.

Perlindungan terakhir membuktikan **21 berkas pelajar identik SHA-256**, **empat checkbox lama tetap identik**, **sembilan kontrak latihan lama identik**, dan **empat naskah lengkap S1–S4 tetap identik** terhadap baseline Git. `git diff --check` diperiksa setelah merapikan EOF referensi.

Seluruh isi belum selesai direfaktor. Setelah pendalaman 04.03, kelanjutan authoring dimulai pada Mini Project Modul 04 sesuai [checkpoint seluruh cakupan](NEXT-ACTION.md). Gate editorial A–H untuk 03.10–03.13 dan 04.01–04.03 sudah dicatat, tetapi uji keterikutan absolute beginner dan penguasaan pelajar belum dinilai.

## Pendalaman teori dan evaluasi · 04.01 alur langkah

Audit awal menemukan dekomposisi, abstraksi, pseudocode, flowchart, dan konversi ke JavaScript diringkas dalam satu pengantar. Tutorial belum merakit artefak dari file kosong, sedangkan pengujian lama memeriksa `latihan.mjs` yang masih TODO, bukan `mandiri-saya.js`. [Materi 04.01](../04-logika-dan-problem-solving/01-alur-langkah/TEORI.md) kini menghubungkan satu masalah dari kontrak dan IPO, dekomposisi, pola, abstraksi, pseudocode, flowchart, program JavaScript, jejak, PRIMM, praktik keputusan, tugas mandiri, hingga diagnosis.

Sumber diperiksa langsung sebelum ditulis: R104 OpenStax mendukung CT, dekomposisi, pola, abstraksi, dan algoritma; R105 ASQ mendukung tujuan dan simbol flowchart; R10 MIT OCW membahas algoritma serta kaitannya dengan pemrograman; R08 mendukung syntax JavaScript yang telah diajarkan. Review tahap terpisah menemukan asumsi jumlah barang nol dan total harga belum dinyatakan konsisten; batas data yang sah kini dijelaskan. Review ini dilakukan penulis, bukan review independen. [Matriks A–H](CAKUPAN.md#audit-kepatuhan-seluruh-sesi-ah) mencatat bukti per bagian.

Pada Node.js 24.11.1, contoh mencetak `5000`, diagnosis mencetak `-1000`, dan syntax check untuk keduanya lulus. `npm test` lulus dengan 63 contoh, 2.904 tautan lokal, 78 pemeriksaan struktur lab, regresi Proyek F, serta 141 rekaman A–H yang cocok dengan manifest. `npm run test:kelengkapan` keluar dengan kode 1: 136 sesi masih memiliki gate terbuka dan Modul 22/27 masih IN_PROGRESS secara teknis. `git diff --check` lulus. Tes legacy tidak dijalankan karena ia menguji starter `latihan.mjs` yang TODO; berkas latihan pelajar tidak dibuat atau diubah. Belum ada uji keterikutan absolute beginner atau bukti kemampuan pelajar, sehingga status 04.01 tetap IN_PROGRESS.

## Pendalaman teori dan evaluasi · 04.02 algoritma keranjang

Audit awal menemukan spesifikasi, model data array/object, `for`, filter `if`, akumulator, dan kasus nol dikumpulkan dalam uraian singkat; tutorial langsung memberi instruksi loop gabungan tanpa syntax bertahap. [Materi 04.02](../04-logika-dan-problem-solving/02-algoritma-keranjang/TEORI.md) kini menjelaskan kontrak data, array indeks nol, object, beda total dan count, pseudocode, urutan `for`, predikat, akumulator, `return`, invarian, trace table, tutorial dari file kosong, PRIMM, praktik terbimbing, tugas mandiri, dan diagnosis.

R13/R14/R16/R17/R18 MDN diperiksa untuk kondisi, loop, fungsi, array dan object; R10 MIT OCW dipakai untuk konteks algoritma. Review penulis yang dipisahkan dari authoring menemukan bahwa `const` tidak membekukan isi array/object dan simbol blok `for`/`if` belum diterangkan; kedua batas ini kini dijelaskan. Review ini tidak independen. Contoh pada Node.js 24.11.1 menghasilkan `7000`, sedangkan diagnosis menghasilkan `0`; syntax check lulus. Kontrol sementara menjalankan tujuh pemeriksaan logika atas data normal, kategori lain, kapitalisasi, array kosong, nilai nol, penjumlahan nol dan input yang tidak berubah. Pemeriksa `uji-latihan.mjs 04.02` tidak dijalankan karena berkas `mandiri-saya.js` adalah hasil pelajar yang belum dibuat. Tes legacy tidak dijalankan karena `latihan.mjs` masih TODO.

`npm test` lulus dengan 63 contoh, 2.910 tautan lokal, 78 pemeriksaan struktur lab, regresi Proyek F, dan kecocokan 141 rekaman A–H. `npm run test:kelengkapan` berakhir dengan kode 1: 135 sesi masih memiliki gate terbuka dan Modul 22/27 masih IN_PROGRESS secara teknis. `git diff --check` lulus. Bukti editorial A–H dicatat pada [matriks](CAKUPAN.md#audit-kepatuhan-seluruh-sesi-ah), tetapi belum ada uji pemula manusia atau bukti kemampuan pelajar; status 04.02 tetap IN_PROGRESS.

## Pendalaman teori dan evaluasi · 04.03 uji asumsi dan invarian

Audit awal menemukan asumsi, contoh penyangkal, hitungan vs penjumlahan, dan bukti invarian terlalu padat untuk pemula; kode tutorial juga perlu dibangun bertahap dari file kosong. [Materi 04.03](../04-logika-dan-problem-solving/03-uji-asumsi-dan-invarian/TEORI.md) kini mengikat kontrak hitungan pada array stok, menguji `>=` dengan nilai tepat batas, membedakan count dari sum dengan satu elemen, dan menjelaskan invarian melalui keadaan awal, pemeliharaan setiap putaran, serta kondisi akhir. Tutorial merakit `if` terlebih dahulu, memodifikasi satu operator, lalu mengganti seluruh isi dengan loop; PRIMM, praktik flowchart, tugas suhu mandiri, dan batas tes stdout dijelaskan pada langkah terkait.

Pascareview terpisah dari authoring menemukan prasyarat fungsi dan siapa yang mencetak hasil `return` perlu ditegaskan; keduanya kini dijelaskan sebelum latihan mandiri. Review dilakukan penulis sendiri, bukan reviewer independen. Matriks [A–H](CAKUPAN.md#audit-kepatuhan-seluruh-sesi-ah) mencatat bukti tiap gate editorial, tetapi belum ada uji keterikutan absolute beginner atau bukti kemampuan pelajar; status tetap IN_PROGRESS. Karya pelajar, checkbox, jurnal, dan starter TODO tidak diubah.

Verifikasi pada Node.js 24.11.1: `node --check` lulus untuk contoh dan diagnosis; contoh mencetak `2`, diagnosis yang sengaja salah mencetak `7`, dan kontrol sementara lulus tujuh kasus termasuk batas inklusif, nilai negatif tepat batas, array kosong, duplikat, pembedaan count vs sum, serta ketidakberubahan data. Kontrol ini menguji logika penulis, bukan karya atau penguasaan pelajar. `npm test` lulus: 63 contoh, 2.916 tautan lokal, 78 struktur lab, regresi Proyek F, dan 141 rekaman A–H cocok dengan manifest. `npm run test:kelengkapan` keluar dengan kode 1 karena 134 sesi masih memiliki gate terbuka; Modul 22 dan 27 juga masih IN_PROGRESS secara teknis. `git diff --check` dan parsing `.internal/sesi.json` lulus. Tes legacy tidak dijalankan karena memeriksa starter `latihan.mjs` ber-TODO, bukan artefak mandiri yang harus dibuat pelajar.


## Pendalaman teori dan evaluasi · 8 Desember 2026

Basis awal adalah commit `e69d010eab6afd69ad6873fff021f0bfbe5d9784` pada main. [Lampiran pendalaman](MASTER-SPECIFICATION.md#pendalaman-teori-dan-kualitas-pedagogis) diterapkan melalui audit isi dan implementasi empat sesi awal. [Audit](AUDIT.md#audit-kedalaman-teori-8-desember-2026) membedakan temuan yang diperbaiki dari temuan yang masih terbuka. [Empat bukti](CAKUPAN.md#pendalaman-teori-dan-empat-bukti) menggantikan pembacaan status lama sebagai jaminan kedalaman seluruh materi.

| Materi yang benar-benar diubah | Perbedaan isi dan tutorial |
| --- | --- |
| [03.03 · variabel](../03-javascript-dasar/03-variabel/TEORI.md) | Patokan 10 subbab. Tambahan aturan nama, identifier/literal, deklarasi/inisialisasi/assignment, let tanpa nilai, pembacaan dini, deklarasi ganda, nilai direkam sebelum/sesudah perubahan, pilihan let/const dan jejak. Tutorial memakai tutorial-variabel-saya.js dari berkas kosong. |
| [03.01 · pesan](../03-javascript-dasar/01-halo-dunia/TEORI.md) | Delapan subbab. Makna console, titik, log, kurung, argumen, kutip, titik koma, komentar, urutan dan dua gejala kegagalan. Tutorial memakai tutorial-pesan-saya.js. Diagnosis yang sudah diperbaiki tidak dikembalikan menjadi salah. |
| [03.02 · nilai](../03-javascript-dasar/02-nilai-dan-tipe/TEORI.md) | Sepuluh subbab. String dan number, typeof, Boolean, undefined dan null dicoba terpisah sebelum digabungkan. Ada jeda pemahaman, variasi kutip/spasi/kode rak dan transfer data pengunjung. Tutorial memakai tutorial-nilai-saya.js. |
| [03.04 · konversi](../03-javascript-dasar/04-konversi-tipe/TEORI.md) | Sepuluh subbab. Penggabungan, Number, hasil bernama, perhitungan, String, kehilangan nol di depan, NaN, isNaN dan validitas input dipisah. Tutorial memakai tutorial-konversi-saya.js, dengan nama antara sebelum panggilan bertingkat. |
| [Praktikum 03.03](../03-javascript-dasar/03-variabel/PRAKTIKUM.md) dan evaluasi 03.01–03.04 | Review source, prediksi dan jejak melengkapi pemeriksaan output. Empat dataset kursi mencakup tanpa pesanan, kapasitas baru dan nol sejak awal. Transfer memakai kupon bengkel. Masalah mandiri tetap tanpa solusi lengkap. |

Pemeriksaan teknis dilakukan pada Node.js **24.11.1**. Tahap kumulatif dijalankan sesuai urutan tutorial, sedangkan contoh pengganti diuji pada berkas baru di direktori sementara.

- **80 eksekusi** contoh, tahap, variasi dan diagnosis cocok dengan output atau gejala yang ditulis. Termasuk **11 error yang memang diharapkan**, yaitu SyntaxError, ReferenceError dan TypeError pada kasus yang diberi label.
- **20 pemeriksaan kontrak dan variasi** dilakukan dalam salinan sementara. Berkas absen dan keluaran salah gagal sesuai kontrak. Kontrol benar lulus. Empat dataset 03.03 juga dijalankan pada salinan kode pelajar yang sudah ada, dengan mengganti hanya data awal dan jumlah dipesan.
- Satu kontrol yang hanya mencetak jawaban tetap terbukti **tetap lulus** tes output 03.03. Ini mencatat batas pemeriksa, bukan membuktikan konsep. Label suite kini menyebut dataset contoh. Review implementasi dan variasi manual tetap wajib pada tingkat ini.
- **21 berkas pelajar** tetap sama secara SHA-256. Empat checkbox lama pada praktikum 03.03 tetap identik dan tidak ada checkbox penguasaan baru yang diisi. Empat kontrak latihan lama dalam teori dipertahankan persis.
- `npm test` lulus, menjalankan **63 contoh**, memeriksa tautan lokal dan struktur **78 lab**, serta meluluskan regresi Proyek F. Pemeriksaan struktur lab tidak menjalankan seluruh runtime lab.
- `npm run test:kelengkapan` keluar dengan kode **1** karena **Modul 22 dan 27 masih IN_PROGRESS**. Workflow GitHub terkelola serta interaksi/pembaca layar/teks besar pada perangkat tetap mengikuti rincian checkpoint teknis sebelumnya. Kedalaman teori yang masih terbuka adalah keterbatasan tambahan di luar pemeriksaan validator ini.
- `git diff --check` lulus pada perubahan tahap ini. Rujukan teknis dan tujuh sumber pengajaran dicatat beserta batas akses pada [catatan riset](research/REFERENSI.md#riset-pendalaman-teori-8-desember-2026).

Kelengkapan pendalaman 03.01–03.04 berstatus IMPLEMENTED dan ketepatan contoh yang disebut di atas VERIFIED dalam lingkup pengujian itu. Kesiapan pedagogis baru ditinjau oleh editor melalui prasyarat dan percobaan mengikuti langkah. **Uji langsung oleh absolute beginner belum dilakukan.** Kemampuan pelajar belum dinilai ulang, dan hasil kontrol tidak mengisi level penguasaan.

Seluruh repositori belum memenuhi standar kedalaman baru. Temuan HTML, CSS, React, prinsip, pattern dan Rust tetap terbuka. Snapshot sebelum pendalaman 03.05 mengarahkan pekerjaan ke [03.05 · operator](../03-javascript-dasar/05-operator/TEORI.md); checkpoint terbaru setelah 03.10 mengarahkan kelanjutan ke [NEXT-ACTION](NEXT-ACTION.md).

## Pendalaman teori dan evaluasi · 03.10 array

Audit awal menemukan bagian array, indeks, `length`, loop, dan mutasi masih digabungkan, belum cukup membantu pemula membangun program dari berkas kosong. [Materi 03.10](../03-javascript-dasar/10-array/TEORI.md) kini memiliki 12 tahap: kebutuhan dan literal; akses indeks serta batas; loop; assignment, `push`, dan batas `const`; akumulator dan fungsi; PRIMM; diagnosis off-by-one; praktik terbimbing; dan tugas mandiri. Metadata sesi mencatat R09, R17, R100, dan R101. Validator referensi diperluas agar menerima ID dengan dua digit atau lebih.

Review independen menemukan dua masalah alur: berkas variasi fungsi tidak disebut, dan perintah tes legacy dapat gagal tanpa penjelasan bahwa starter berbeda masih TODO. Keduanya telah diperbaiki. Matriks [CAKUPAN](CAKUPAN.md#audit-kepatuhan-seluruh-sesi-ah) mencatat bukti tiap gate A–H sebagai cukup untuk isi yang ditinjau; baris status 03.10 tetap IN_PROGRESS karena belum ada uji keterikutan absolute beginner. Tidak ada karya pelajar atau checkbox progres yang diubah.

Verifikasi yang dilakukan: `npm test` lulus dengan 63 contoh, 2.882 tautan lokal, 78 pemeriksaan struktur lab, tes regresi Proyek F, dan 141 rekaman A–H yang cocok dengan manifest. Node.js 24.11.1 menjalankan contoh praktik bertahap serta variasi fungsi kosong/satu elemen; `node --check` lulus untuk contoh array, diagnosis, dan starter. Output tugas mandiri tidak dijalankan karena `mandiri-saya.js` belum ada dan merupakan berkas pelajar. Tes legacy tidak dijalankan karena menguji `latihan.mjs` yang masih TODO, bukan tugas mandiri sesi ini. `npm run test:kelengkapan` keluar dengan kode 1 karena 140 sesi masih memiliki gate pedagogis terbuka dan Modul 22/27 masih IN_PROGRESS; hasil ini mencatat backlog seluruh akademi, bukan kegagalan tes 03.10.

## Pendalaman teori dan evaluasi · 03.11 object

Audit awal menemukan teori object terlalu ringkas: literal, key/property, titik, kurung siku, mutasi, dan error nama properti belum diajarkan bertahap; tutorial dan praktik juga belum merakit object dari berkas kosong. [Materi 03.11](../03-javascript-dasar/11-object/TEORI.md) kini memiliki 12 subbab untuk membedakan object dan array, membangun literal, membaca key tetap/dinamis, menangani `undefined`/`NaN`, memahami mutasi vs `const`, memakai fungsi berparameter, menelusuri dan memperbaiki bug, lalu mengerjakan praktik dan tugas mandiri.

Review independen menemukan satu kesalahan rujukan: R17 membahas indexed collections, bukan object. Atribusi sintaks object kini diarahkan ke R18; R17 hanya mendukung perbandingan dengan array. Matriks [CAKUPAN](CAKUPAN.md#audit-kepatuhan-seluruh-sesi-ah) mencatat bukti editorial A–H. Status 03.11 tetap IN_PROGRESS karena belum ada uji keterikutan absolute beginner. `mandiri-saya.js`, starter, jurnal, dan checkbox pelajar tidak diubah.

Verifikasi: Node.js 24.11.1 menghasilkan `Buku`, `3`, `6000`, `6400`, dan `0` sesuai tahap yang ditulis; contoh diagnosis menghasilkan `NaN`; `node --check` lulus untuk contoh, diagnosis, dan starter. `npm test` lulus dengan 63 contoh, 2.887 tautan lokal, 78 pemeriksaan struktur lab, tes regresi Proyek F, dan 141 rekaman A–H yang cocok dengan manifest. `npm run test:kelengkapan` keluar dengan kode 1 karena 139 sesi masih memiliki gate terbuka dan Modul 22/27 masih IN_PROGRESS; backlog itu bukan kegagalan sesi 03.11. Output tugas mandiri tidak dijalankan karena berkas pelajar belum dibuat. Perintah tes legacy sengaja tidak dijalankan: `latihan.mjs` masih berisi TODO dan menguji artefak yang berbeda.

## Pendalaman teori dan evaluasi · 03.12 tata bahasa

Audit awal meminta pohon AST konkret, perbedaan syntax error dengan hasil sah yang keliru, tutorial berkode bertahap, serta instruksi diagnosis pada salinan. [Materi 03.12](../03-javascript-dasar/12-tata-bahasa/TEORI.md) kini memakai satu kebutuhan toko untuk memperkenalkan token, initializer, expression/statement, AST aritmetika sederhana, precedence, SyntaxError yang dapat diperiksa, dan hasil berbeda saat aturan biaya berubah. Praktik katering dan tugas mandiri menjadi konteks terpisah.

Review independen menemukan dua koreksi penting: `=` pada deklarasi `const` harus dibedakan dari assignment expression; R12 dan R44 tidak menjelaskan format AST. Materi kini membedakan initializer, memetakan R09/R44/R12 sesuai klaim, dan mencatat R102 (spesifikasi komunitas ESTree) dengan batas bahwa diagram bukan AST internal Node/V8. Matriks [CAKUPAN](CAKUPAN.md#audit-kepatuhan-seluruh-sesi-ah) memuat bukti A–H; status tetap IN_PROGRESS karena uji keterikutan pemula belum dilakukan.

Verifikasi teknis dilakukan pada Node.js 24.11.1: ekspresi menghasilkan 4500, 2100, dan 3900; praktik katering menghasilkan 2600 dan 2100, serta 0 dan 500 untuk jumlah nol. `node --check` mereproduksi SyntaxError pada ekspresi yang sengaja tidak lengkap; pemeriksaan sintaks lulus untuk contoh, diagnosis, dan starter. `npm test` lulus dengan 63 contoh, 2.894 tautan lokal, 78 pemeriksaan struktur lab, tes regresi Proyek F, dan 141 rekaman A–H yang cocok dengan manifest. `npm run test:kelengkapan` keluar dengan kode 1 karena 138 sesi masih memiliki gate terbuka dan Modul 22/27 masih IN_PROGRESS; backlog itu bukan kegagalan sesi 03.12. Tes legacy tidak dijalankan karena starter berisi TODO; `mandiri-saya.js` tidak dibuat atau diubah.

## Pendalaman teori dan evaluasi · 03.13 switch

Audit awal menemukan semantik `switch`, `case`, `default`, fall-through, dan `break` terlalu padat; tutorial memakai instruksi inline dan kurang menunjukkan keadaan file. [Materi 03.13](../03-javascript-dasar/13-pilihan-switch/TEORI.md) kini mengajarkan satu cabang, menambah pilihan/default, menguji strict match dan kapitalisasi, mereproduksi fall-through, membandingkan `if`, serta menyediakan praktik dan tugas mandiri terpisah.

Review independen menemukan nilai contoh tidak dipulihkan sebelum PRIMM sehingga langkah berikutnya dimulai dari keadaan yang salah. Instruksi kini memulihkan `'pickup'`. Pemeriksaan sumber juga menemukan R19 adalah dokumentasi test runner, bukan semantik switch; rujukan diganti dengan R103 dari MDN dan klaim tentang strict matching, default, fall-through, break, serta return ditautkan ke sumber yang tepat. Matriks [CAKUPAN](CAKUPAN.md#audit-kepatuhan-seluruh-sesi-ah) mencatat bukti A–H. Status tetap IN_PROGRESS hingga ada uji keterikutan pemula.

Verifikasi pada Node.js 24.11.1 menghasilkan `Ambil`, `Kirim`, `Tidak dikenal`, dan hasil debugging `Kirim` sebelum perbaikan. Contoh alternatif `if` dan praktik kantin juga dijalankan; syntax check lulus. Setelah checkpoint diperbarui, `npm test` lulus: 63 contoh, 2.901 tautan lokal, 78 pemeriksaan struktur lab, regresi Proyek F, dan kecocokan 141 rekaman A–H dengan manifest. `git diff --check` lulus. `npm run test:kelengkapan` berakhir dengan kode 1 sebagaimana diharapkan: 137 sesi masih memiliki gate terbuka; Modul 22 dan 27 masih IN_PROGRESS secara teknis. Karya mandiri tidak dijalankan karena berkas pelajar tidak tersedia; tes legacy tidak dijalankan karena starter-nya masih TODO.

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
