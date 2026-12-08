# 14.04 — Ukur pertumbuhan dan uji pemulihan

**Prasyarat** · [14.03](../03-transaksi-dan-indeks/TEORI.md). Siapkan database kosong terpisah untuk pemulihan dan akses yang sesuai pada skema sumber.

## Tutorial kecil — Ukur penyimpanan sebelum menata data

Ukur `pg_relation_size` untuk tabel, `pg_indexes_size` untuk indeks, dan `pg_total_relation_size` untuk keseluruhan yang dicatat PostgreSQL. Untuk beberapa sampel, catat jumlah baris, ukuran heap, ukuran indeks, waktu, dan jenis beban. Perkiraan sederhana memakai selisih ukuran per hari dan batas kapasitas. Sertakan cadangan untuk lonjakan, retensi log, dump, dan pertumbuhan indeks. Tidak semua perubahan ukuran sebanding dengan jumlah baris.

`VACUUM` membuat ruang dari versi baris mati dapat digunakan kembali. Autovacuum menjalankan pemeliharaan secara otomatis sesuai aturan. Periksa statistik dan query tertahan sebelum menyimpulkan indeks atau tabel bengkak. Jangan memaksa `VACUUM FULL` pada layanan tanpa memahami lock dan biaya. Suatu log atau arsip memiliki aturan retensi sendiri. Replikasi mengirim perubahan ke salinan layanan. Backup terpisah dan latihan restore membantu menghadapi penghapusan atau kehilangan data yang juga bisa direplikasi.

Kerjakan [diagnosis pertumbuhan](DIAGNOSIS-PERTUMBUHAN.md) dengan fixture bertahap untuk menghubungkan heap, pertumbuhan indeks, churn pembaruan, retensi, dan kapasitas.

## Tutorial kecil — Coba partisi dan arsip dari fixture

```sh
psql -X -v ON_ERROR_STOP=1 -f 14-database-engineering/04-pertumbuhan-dan-pemulihan/retensi.sql
```

Lacak aturan batas tanggal. November menghasilkan dua kandidat arsip, Desember satu event aktif. Baca rencana query Desember untuk melihat partisi yang dipilih. Bandingkan alternatif tabel tanpa partisi dengan indeks yang tepat. Partisi berguna ketika pola akses dan pengelolaan data sejalan dengan kunci. Sharding menambah biaya distribusi dan transaksi; pertimbangkan setelah pengukuran dan pilihan yang lebih kecil tidak cukup.

## Tutorial kecil — Siapkan backup dan buktikan pemulihan

Simpan skema dan data fixture melalui `pg_dump`. Restore ke database kosong dengan nama berbeda. Isi `AKADEMI_DB_RESTORE` dengan nama database lab tujuan, lalu jalankan `bash 14-database-engineering/04-pertumbuhan-dan-pemulihan/pemulihan.sh`. Skrip mengecek jumlah ruang dan pemesanan. Tambah pengecekan constraint, beberapa hasil JOIN, serta sampel isi. Catat lama restore dan berapa data boleh hilang sejak backup terakhir. Dalam sistem nyata, pisahkan hak backup, akses restore, dan retensi berkas cadangan.

**Mandiri** · Buat tiga ukuran fixture, ukur, dan usulkan kebijakan arsip hingga konfirmasi kiriman. Rancang query inspeksi penggunaan koneksi serta ukuran dua indeks. Buktikan restore, jelaskan logika retensi, dan bedakan keuntungan indeks, partisi serta pemisahan database. Selesai jika pengujian restore dapat diulang dan bukti pertumbuhan disertai kondisi pengukurannya.

**Langkah berikutnya** · [14.05 — Bandingkan SQL dan ORM](../05-orm/TEORI.md).

**Rujukan** · [R55](../../.internal/research/REFERENSI.md#r55), [backup PostgreSQL](https://www.postgresql.org/docs/18/backup-dump.html).
