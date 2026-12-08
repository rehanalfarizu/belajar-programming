# Siklus hidup layanan reservasi ruang

**Tujuan** · Telusuri satu aturan bisnis dari permintaan klien ke kontrak, kode, uji penerimaan, pemantauan, dan penghentian layanan. Jalankan irisan lokal dengan Node.js. Gunakan data sintetis untuk rancangan operasi dan catat lingkungan tempat bukti diambil.

## 1. Planning dan kelayakan

Perpustakaan komunitas menerima pesanan kursi lewat pesan. Dua relawan pernah menjanjikan kursi terakhir kepada orang berbeda karena keduanya melihat salinan catatan pada waktu berbeda. Pengelola membutuhkan keputusan yang konsisten dan cara memeriksa keputusan yang keliru.

**Planning** menetapkan siapa yang memutuskan, masalah yang ditangani, ukuran keberhasilan, waktu, dan anggaran. Pengelola memiliki aturan dan penerimaan, relawan menguji alur, pengembang membuat serta merawat irisan, dan operator menangani pemulihan. Catat kondisi awal, misalnya jumlah bentrok dalam 20 pemesanan simulasi. Target v1 pada uji lokal adalah nol pesanan ganda dalam skenario yang disepakati. Estimasikan pekerjaan per irisan, misalnya kutipan biaya, penyimpanan, operasi, dan serah terima. Catat asumsi yang bisa mengubah estimasi.

**Feasibility study** menguji apakah rencana layak. Periksa teknis (penyimpanan menjaga kapasitas serentak), operasional (siapa yang merawat pada akhir pekan), ekonomi (biaya hosting dan waktu relawan), jadwal (waktu uji), dan aturan data (akses dan lama penyimpanan). Coba pilihan murah berupa satu buku pencatatan bersama. Beralih ke aplikasi jika pilot memperlihatkan bentrok atau hambatan pelaporan. Catat keputusan lanjut, tunda, atau batalkan dan bukti yang bisa mengubahnya.

Buat daftar risiko saat merencanakan. Untuk kursi dipesan ganda, dampaknya hilangnya tempat yang dijanjikan. Pengelola memiliki risiko itu. Mitigasinya adalah pembaruan kapasitas atomik dan tes dua permintaan serentak. Risiko lain mencakup migrasi rusak, operator kehilangan akses, dan identitas terkumpul berlebihan. Setiap risiko memperoleh pemilik, gejala, tindakan pencegahan, dan tanggapan.

## 2. Requirements engineering dan bukti terukur

Wawancarai relawan lalu putar ulang satu pengajuan berhasil dan satu ditolak. Tulis istilah yang bermakna ganda. “Tersedia” berarti kapasitas yang bisa dijanjikan saat transaksi disimpan. “Kutipan” adalah hitungan biaya sementara. “Konfirmasi” memiliki ID yang menandai kapasitas telah berubah di penyimpanan.

- **User story** menyatukan pelaku, tujuan, dan alasan. Sebagai relawan, saya ingin melihat biaya sebelum konfirmasi agar dapat mengoreksi jumlah kursi.
- **Kebutuhan fungsional** menentukan perilaku. FR-01 memberi kutipan untuk jumlah bulat positif sampai batas kapasitas. FR-02 mengonfirmasi pesanan dan mengurangi kapasitas satu kali.
- **Aturan bisnis** menentukan keputusan domain. Satu kursi berbiaya 2.000 rupiah pada fixture. Tepat sebesar kapasitas masih diterima.
- **Acceptance criteria** menentukan pengamatan yang cukup untuk menerima kebutuhan. AC-01 hingga AC-03 di bawah bisa diuji dengan fungsi kutipan.
- **Kebutuhan nonfungsional** menentukan batas mutu. NFR-01 meminta form bisa dipakai lewat keyboard dan alasan penolakan tersedia bagi pembaca layar. NFR-02 memasang target latihan waktu respons persentil ke-95 di bawah 250 ms pada staging dengan 100 permintaan sintetis setelah pemanasan. Catat perangkat, beban serentak, dataset, dan metode ukur sebelum menilai hasil.

| Jejak | Kondisi dan tindakan | Bukti yang diharapkan |
| --- | --- | --- |
| FR-01 / AC-01 | Sisa 3, ajukan 3, biaya 2.000 | Kutipan diterima, total 6.000 |
| FR-01 / AC-02 | Sisa 3, ajukan 4 | Penolakan `kapasitas`, tanpa total |
| FR-01 / AC-03 | Sisa 3, ajukan 0 | Penolakan `jumlah`, tanpa total |
| FR-02 / AC-04 | Sisa 1, ajukan dua konfirmasi sah serentak | Satu konfirmasi tersimpan, satu penolakan, sisa 0 |
| FR-02 / AC-05 | Ulangi konfirmasi dengan kunci dan isi yang sama | ID yang sama, kapasitas berkurang satu kali |
| NFR-01 / AC-06 | Isi form lewat keyboard dan ajukan jumlah nol | Fokus mencapai tombol, alasan bisa dibaca, isian tersedia |
| NFR-02 / AC-07 | Jalankan beban yang disepakati di staging | Jumlah permintaan, distribusi waktu, tingkat gagal, dan kesimpulan terhadap batas |

Jika relawan meminta diskon, tulis aturan dan kriteria untuk kasus di bawah, tepat pada, dan di atas batas. Lacak perubahan sejak brief sampai tes. Catat siapa yang menyetujui keputusan saat biaya atau kebijakan pengembalian berubah.

## 3. Rancang pengalaman, perangkat lunak, data, dan arsitektur

**UX** mencakup urutan kerja serta pemulihan ketika pengguna salah. Alur v1 adalah pilih sesi, masukkan jumlah, baca kutipan, konfirmasi, baca status. **UI** membawa alur itu lewat label, elemen form, fokus, dan pesan. Gambar kondisi siap, ditolak, serta dikonfirmasi. Coba prototipe kertas dengan relawan. Jika mereka menekan konfirmasi dua kali, minta mereka menjelaskan hasil yang diharapkan.

**Software design** menetapkan batas fungsi dan hasil yang dijanjikan. `quote({count, seats, fee})` menghitung kutipan tanpa menulis data. `confirm(request)` melakukan transaksi dan menerbitkan ID reservasi. Pemisahan membuat tes perhitungan berjalan cepat dan tes transaksi dapat mengukur perilaku penyimpanan nyata.

**Database design** menetapkan arti entitas, hubungan, dan kendala. Mulai dengan `session(id, remaining)` dan `reservation(id, session_id, count, request_key)`. Referensi sesi harus valid dan jumlah kursi positif. Di dalam transaksi, ubah `remaining` hanya jika cukup, lalu simpan reservasi. Uji rollback bila penyimpanan reservasi gagal setelah kapasitas diperbarui. Jika kunci permintaan unik per pelaku, simpan asosiasi pelaku dan sidik jari isi permintaan. Tolak penggunaan kunci yang sama untuk isi baru. Gambarkan hubungan dan gunakan [praktik basis data](../../14-database-engineering/00-panduan.md) untuk melatih transaksi dan konkurensi.

**Architecture design** menetapkan batas komponen dan arah dependensi. Mulai dengan satu aplikasi, dengan UI, aturan inti, dan penyimpanan pada bagian terpisah. Gunakan satu sumber kebenaran untuk kapasitas. Tambahkan adapter notifikasi saat pengguna membutuhkannya. Jika notifikasi gagal sementara, status reservasi yang sudah tersimpan tetap benar. Ikuti [arah dependensi](../../18-software-architecture/01-batas-dan-adapter/TEORI.md) dan [konsistensi serta outbox](../../18-software-architecture/02-data-dan-kegagalan/TEORI.md). Catat keputusan desain beserta konteks, pilihan, konsekuensi, dan kondisi peninjauan.

## 4. Implementasikan dan uji satu irisan

Dari akar akademi, prediksi tiga keluaran program sebelum menjalankannya.

```sh
node 16-software-engineering/01-kebutuhan/kontrak.mjs
node --test 16-software-engineering/01-kebutuhan/uji.test.mjs
```

Buka [fungsi kutipan](kontrak.mjs) dan [tesnya](uji.test.mjs). Jejaki masukan 0, 3, dan 4 melalui penjaga jumlah, penjaga kapasitas, dan perhitungan. Harapannya penolakan `jumlah`, penerimaan dengan total 6000, lalu penolakan `kapasitas`. Salin kedua file ke ruang latihan dan sesuaikan import jika nama file berubah. Pada salinan, ubah `count > seats` menjadi `count >= seats`. Prediksi aturan yang terpengaruh, jalankan tes, dan pulihkan operator setelah melihat kasus batas gagal. Jika tes masih lulus, periksa file yang diimpor dan kasus yang dijalankan.

Tes unit membuktikan aturan kutipan pada fixture. Untuk FR-02, tes integrasi membutuhkan basis data latihan dan dua transaksi terpisah. Untuk NFR-01, jalankan alur dengan keyboard dan pembaca layar. Untuk NFR-02, ukur respons staging dengan beban yang dicatat. Sebelum rilis, relawan mengulangi skenario penerimaan dan mencatat bukti untuk pengelola. [Modul 17](../../17-testing-dan-quality/00-panduan.md) mengajarkan pemilihan lapisan uji.

## 5. Rilis, pantau, rawat, evaluasi, dan hentikan

| Tahap | Keputusan dan tindakan | Bukti yang bisa diperiksa |
| --- | --- | --- |
| Deployment | Simpan versi artefak, jalankan migrasi secara kompatibel, deploy ke staging, jalankan smoke test, lalu izinkan produksi setelah penerimaan. Siapkan rollback aplikasi dan prosedur pemulihan data. | Versi, uji baca dan tulis, keputusan rilis, latihan pemulihan |
| Monitoring | Pantau konfirmasi, penolakan karena kapasitas, kegagalan penyimpanan, latensi, dan antrean bila dipakai. Gunakan ID korelasi. Hilangkan muatan data pribadi dari log. | Satu log sintetis dari permintaan sampai hasil, metrik dengan periode, ambang, dan pemilik respons |
| Maintenance | Jadwalkan pembaruan dependensi, uji restore dari cadangan, tangani laporan kesalahan dan perubahan aturan. Tulis kompatibilitas dan prosedur pemulihan sebelum migrasi. | Gejala, diagnosis, perbaikan, uji regresi, perubahan runbook, dan jadwal berikutnya |
| Evaluation | Hitung bentrok dan waktu operator pada volume yang sebanding dengan baseline. Catat kendala sampel. Minta relawan menunjukkan langkah yang masih membingungkan. | Metrik sebelum/sesudah, umpan balik, keputusan, dan penanggung jawab |
| Retirement | Daftar pemanggil layanan, beri tenggat perpindahan, uji ekspor serta impor ulang, putus akses tulis, cabut kredensial, dan matikan proses terjadwal. Jalankan retensi serta penghapusan sesuai kebijakan. | Daftar konsumen, penerimaan hasil pindah, bukti kredensial dicabut, laporan pemrosesan arsip, dan pemilik tindak lanjut |

Latih satu gejala di lingkungan latihan. Gagalkan penyimpanan secara terkendali, prediksi beda penolakan bisnis dan kegagalan internal, lalu cocokkan log dengan status yang dilihat operator. Jika deployment gagal sesudah migrasi, buktikan versi lama bisa membaca skema baru sebelum rollback aplikasi. Ikuti [praktik deployment](../../22-devops-dan-cloud/00-panduan.md) dan [serah terima capstone](../../28-proyek-profesional/03-operasi-dan-serah-terima/TEORI.md).

## 6. Pilih cara mengatur pekerjaan

| Cara | Gagasan dan penerapan pada kasus | Pertukaran |
| --- | --- | --- |
| Waterfall | Atur fase dan persetujuan relatif berurutan. Misalnya, tetapkan aturan sebelum pembangunan dan lakukan verifikasi resmi setelahnya. | Bukti per fase jelas. Biaya koreksi meningkat jika relawan baru melihat alur menjelang akhir. |
| Agile | Utamakan umpan balik dan perangkat lunak yang bisa diperiksa. Demonstrasikan kutipan lebih dahulu, lalu revisi prioritas. | Respons cepat terhadap penemuan. Pengambil keputusan perlu hadir dan memelihara prioritas. |
| Scrum | Product Owner mengurutkan pekerjaan, Scrum Master membantu efektivitas, Developers menghasilkan Increment. Tetapkan Sprint Goal untuk kutipan dan gunakan Sprint Review untuk mendengar relawan. Definition of Done mengikat mutu Increment. | Memberikan irama peninjauan. Acara tanpa keputusan atau umpan balik menghabiskan waktu. |
| Kanban | Definisikan alur, kendalikan work in progress, pantau cycle time, throughput, dan usia tugas aktif. Jika pengujian penuh, bantu menyelesaikan antrean sebelum menarik tugas baru. | Membuka hambatan alur. Ukuran kehilangan arti jika awal dan akhir tugas berubah-ubah. |
| Iteratif | Perbaiki kemampuan yang sama melalui putaran. Versi pertama menolak input, versi berikutnya menjelaskan cara memperbaikinya. | Menggunakan bukti hasil sebelumnya. Tanpa kondisi selesai, revisi mudah berulang terus. |
| Incremental | Tambahkan kemampuan secara bertahap. Rilis kutipan, lalu konfirmasi tersimpan, lalu notifikasi. | Nilai bisa digunakan lebih awal. Setiap tambahan perlu menjaga kompatibilitas. |
| Prototyping | Pakai model murah untuk menguji ketidakpastian, misalnya urutan fokus form. Tetapkan apakah model dibuang atau dipelihara. | Cepat menguji asumsi. Batas model perlu jelas sebelum orang mengandalkannya. |
| DevSecOps | Libatkan pengembangan, keamanan dan operasi sepanjang siklus. Masukkan uji hak akses, pemeriksaan dependensi, build terlacak, prosedur rilis dan respons. | Umpan balik risiko muncul lebih awal. Buat waktu untuk menilai hasil dan merawat otomatisasi. |

Iterasi dan increment bisa berjalan pada proyek yang sama. Scrum atau Kanban mengatur kerja tim. Prototipe menjawab ketidakpastian tertentu. Praktik keamanan dapat diterapkan dalam setiap cara kerja. [Agile Manifesto](https://agilemanifesto.org/), [Scrum Guide](https://scrumguides.org/scrum-guide.html), [The Kanban Guide](https://kanbanguides.org/the-kanban-guide/2025.5/), [NIST SSDF v1.1](https://csrc.nist.gov/pubs/sp/800/218/final).

## 7. Praktikum mandiri dan evaluasi

Alihkan kasus ke peminjaman dua set kamera. Satu peminjam dapat mengajukan lebih dari satu set. Peminjaman dapat berlangsung serentak dan pengembalian harus bisa dikoreksi operator.

1. Tulis brief, pilot yang bisa menggagalkan rencana, dan dua risiko dengan pemilik. Tentukan satu fitur untuk rilis pertama.
2. Tulis user story, dua aturan, dua kebutuhan fungsional, dan satu kebutuhan kualitas terukur. Sertakan kasus normal, batas, penolakan dan konkurensi jika memilih menyimpan hasil.
3. Gambar alur layar, entitas inti, dan batas komponen. Ketik fungsi keputusan di `pinjam-saya.mjs` dan tes di `pinjam-saya.test.mjs`. Jelaskan penamaan atau struktur yang berubah dari contoh reservasi.
4. Buktikan tes gagal ketika satu penjaga sengaja diubah. Pulihkan, lalu jalankan ulang. Tandai bukti UI, basis data, dan operasi menurut lingkungan yang dipakai.
5. Buat rencana rilis, rollback, satu pemicu investigasi, jadwal maintenance, serta rencana penghentian. Jelaskan dua cara mengatur kerja dan alasan memilih salah satunya.

**Selesai jika** pembaca dapat mengikuti satu ID kriteria sampai rancangan dan tes, mereproduksi hasil lokal, menjelaskan satu batas bukti, dan mengikuti rencana saat layanan berubah atau dihentikan. Gunakan evaluasi ini sebelum melanjutkan ke [refactoring](../02-refactoring/TEORI.md).
