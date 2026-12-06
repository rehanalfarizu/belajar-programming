# Rancangan capstone — Inventaris dan transaksi toko

Status pengembangan · [Modul 28](../28-proyek-profesional/00-panduan.md) menyediakan starter inventaris, tes HTTP dan transaksi, rujukan starter spesialisasi, dan rubrik. Batas verifikasi tercatat di [status](BUILD-STATUS.md).

Seorang operator toko mencatat pergerakan stok. Admin mengelola katalog, meninjau selisih stok, dan memulihkan layanan setelah gangguan. Gunakan data fiktif. Mulai dari satu aplikasi web modular, satu API, dan satu PostgreSQL. Catat alasan jika menambah dependensi operasional.

| Milestone | Kriteria penerimaan |
| --- | --- |
| Kebutuhan dan batas | Tulis peran operator/admin, empat alur utama, skema data, dan ADR untuk keputusan yang berdampak. |
| Aplikasi | Frontend bisa dioperasikan dengan keyboard. API membedakan autentikasi dan otorisasi. Transaksi menjaga konsistensi jumlah stok ketika satu langkah gagal. |
| Kualitas dan keamanan | Tes unit menguji aturan stok. Tes integrasi memeriksa transaksi dan izin. Tes browser mencakup satu alur operator dan umpan balik input tidak sah. |
| Operasi | Demonstrasikan deployment lokal, health check, log tanpa rahasia, metrik error, backup dan restore, serta rollback build. |
| Evaluasi | Tunjukkan diagram, PR atau diff, log tes, data pengukuran, dan penjelasan 5 menit tentang satu trade-off. Sediakan dokumentasi penggunaan dan penanganan gangguan. |

Prasyarat dan proyek pengantar dicatat dalam [peta kurikulum](PETA-KURIKULUM.md). Gunakan [rancangan proyek](templates/PROYEK.md) untuk penilaian tiap milestone.

## Jalur capstone menurut spesialisasi

Pilih jalur setelah modul prasyarat dan Final Project terkait selesai. Integrasi mengikuti kebutuhan pengguna jalur tersebut. Gunakan data sintetis, peran dengan izin minimum, pengukuran lokal, dan tempat uji yang kamu kelola.

| Jalur | Briefing | Bukti penerimaan tambahan |
| --- | --- | --- |
| Full-stack engineering | Inventaris toko dikelola operator dan admin. Dua transaksi bersamaan dapat mencoba mengambil unit stok terakhir. | Satu transaksi berhasil dan aturan stok tetap benar. Akses operator dan admin diuji, UI dapat digunakan dengan keyboard, migrasi dan pemulihan PostgreSQL didemonstrasikan. |
| Rust engineering | Layanan pemesanan peralatan menerima dan menyimpan permintaan dari dua klien. Operator meninjau ketersediaan melalui frontend sederhana. | Laporkan kontrak HTTP, model ownership yang menghindari penyalinan tak perlu, hasil tes konkurensi, batas waktu, dan jejak satu permintaan. Pulihkan layanan dari backup yang diuji. |
| Systems programming | Agen lokal mengumpulkan metrik layanan sintetis dan mengirimkannya ke penyimpanan. Operator memerlukan ringkasan dan batas penggunaan sumber daya. | Uji antrean penuh, penyimpanan gagal, dan terminasi bersih. Ukur penggunaan CPU/RAM, laju masukan, dan latensi, lalu jelaskan batas kompleksitas dan kapasitas. Akses dasbor dan data dibatasi berdasarkan peran. |
| AI Engineering | Asisten mencari jawaban dari katalog dan panduan fiktif. Pengguna meninjau sumber jawaban dan operator membatasi dokumen yang boleh dilihat tiap peran. | Jawaban memiliki rujukan atau menyatakan bukti tidak cukup. Evaluasi retrieval, isolasi izin, keluaran terstruktur, beban, biaya, dan input rekayasa defensif pada fixture lokal. Tunjukkan fallback dan monitoring. |
| Spesialisasi tambahan | Pindahkan satu alur pada brief yang sama ke teknologi pilihan yang ada di [matriks](CAKUPAN.md#penguasaan-bahasa-dan-teknologi). | Bandingkan kontrak, kemudahan pengujian, biaya pemeliharaan, dan bukti operasi pada kasus yang sama. |

Setiap jalur menyerahkan rancangan kebutuhan, batas arsitektur, tes unit dan integrasi, skenario keamanan defensif, pengukuran performa dengan analisis Big O, strategi retention dan pemulihan data, langkah deployment, pemantauan, estimasi biaya, serta panduan pemeliharaan. Sampel uji mencakup volume kecil yang hasilnya dapat dicek tangan, volume mendekati kapasitas, akses tanpa izin, data gagal dipulihkan, dan respons aplikasi pada input yang tidak sah. Pelajar menetapkan target latensi, batas ukuran data, frekuensi backup, dan biaya sebelum mengukur.

Rubrik capstone menilai kebenaran kontrak dan izin, batas desain, bukti tes dan diagnosis, hasil pengukuran, operasi dan recovery, serta kemampuan menjelaskan trade-off. Cek dokumen penggunaan melalui percobaan menjalankan dari lingkungan bersih. Starter dan fixture tiap jalur tertaut pada [brief Modul 28](../28-proyek-profesional/01-brief-dan-penerimaan/TEORI.md).
