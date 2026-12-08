# 28.03 — Operasi, pemulihan dan serah terima

**Prasyarat** · [28.02](../02-irisan-inventaris/TEORI.md), [deployment](../../22-devops-dan-cloud/00-panduan.md), [performa](../../20-performance-dan-scalability/00-panduan.md).

Release menyangkut artefak, data, owner, bukti dan cara pulih. Pastikan reviewer lain dapat menjalankan proyek dari fixture bersih. Untuk database, nyatakan retensi, kebijakan migrasi, verifikasi backup dan syarat restore. Untuk UI, cek keyboard, fokus, kegagalan jaringan dan pesan status. Catat angka dan batas pengukuran.

## Bangun runbook yang bisa diulang

Tulis versi runtime, pembuatan fixture, perintah tes, environment, health dan rollback aplikasi. Tambah readiness yang mengecek kemampuan database dalam batas waktu. Tentukan tindakan untuk status 500 yang meningkat. Prediksi apakah rollback image cukup ketika schema berubah. Pakai [praktikum pemulihan](../../14-database-engineering/04-pertumbuhan-dan-pemulihan/TEORI.md) untuk basis data terpisah. Buktikan jumlah ledger dan stok cocok.

## Praktik mandiri dan debugging

Buat deploy lokal bersih, satu kegagalan simulasi dan pemulihan. Ukur latensi sukses, error, query, jumlah record dan biaya saat tumbuh. Uji API dengan fixture dan UI dengan keyboard. Jalankan `npm --prefix 28-proyek-profesional/lab run test:browser` setelah memasang browser Playwright. [Tes operator](../lab/uji-browser/operator.spec.mjs) menjalankan UI dan router HTTP dengan repository in-memory. Verifikasi transaksi database menggunakan suite terpisah. Jika bukti gagal diulang, periksa working directory, versi, seed, port, autentikasi dan scope. Pastikan commit/diff, ADR dan laporan menunjukkan perubahan yang sama.

## Evaluasi maintenance dan penghentian

Bawa satu aturan dan kriteria dari brief menuju log operasi. Tetapkan siapa mengulas error, kapan dependensi diperbarui, interval latihan restore, dan ambang untuk meninjau kapasitas. Saat sumber data pindah atau produk dihentikan, daftar pengguna dan integrasi, jadwalkan migrasi, uji ekspor serta keterbacaan arsip, cabut kredensial, lalu matikan titik masuk yang sudah selesai dialihkan. Rinci apa yang boleh dipertahankan sesuai kebijakan fixture, dan bagaimana pemilik mengonfirmasi penghapusan. Gunakan [contoh siklus hidup](../../16-software-engineering/01-kebutuhan/SDLC.md#5-rilis-pantau-rawat-evaluasi-dan-hentikan) untuk menyusun bukti.

## Bukti penguasaan

Jalankan `npm --prefix 28-proyek-profesional/lab test`. Serahkan demo lima menit, runbook, output dan estimasi yang disertai asumsi. Rujukan [backup](../../.internal/research/REFERENSI.md#r32) dan [rekayasa software](../../.internal/research/REFERENSI.md#r19).

**Langkah berikutnya** · [Mini Project — Milestone pertama](../04-mini-project.md).
