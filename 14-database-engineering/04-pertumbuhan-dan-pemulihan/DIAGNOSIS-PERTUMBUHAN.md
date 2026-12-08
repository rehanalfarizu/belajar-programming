# Diagnosis pertumbuhan tabel, indeks, log, dan cadangan

**Tujuan** · Bedakan kenaikan jumlah baris, ukuran indeks, dan churn akibat pembaruan sebelum memilih perubahan skema atau retensi. Gunakan database latihan dan data sintetis.

## 1. Prediksi hasil beban bertumbuh

Baca [pertumbuhan.sql](pertumbuhan.sql). Satu baris menggambarkan kejadian dengan ID, tanggal, ruang, dan catatan. Skema sementara ada di dalam transaksi yang diakhiri rollback. Skrip menambah data sampai 1.000, 10.000, dan 50.000 baris, memasang indeks gabungan, lalu membarui catatan pada 20.000 baris. Tulis tahap mana yang membuat jumlah entri berubah dan tahap mana yang dapat menambah byte tanpa mengubah hitungan.

Dari akar akademi, pilih sendiri nama database latihan dan pakai perintah ini. Simpan hasil dengan tanggal dan versi PostgreSQL.

```sh
psql -X -v ON_ERROR_STOP=1 -d akademi_lab -f 14-database-engineering/04-pertumbuhan-dan-pemulihan/pertumbuhan.sql
```

Harapkan jumlah baris 1.000, 10.000, 50.000, 50.000, dan 50.000 berturut-turut. Query selektif menemukan lima baris ruang 3 pada 1 Juli. Query retensi menemukan 899 kandidat dengan tanggal sebelum 10 Januari. Nilai byte dan waktu bergantung lingkungan. Indeks primer sudah memakai ruang pada tahap awal. Bandingkan ukuran indeks antara tahap 03 dan 04 untuk melihat biaya indeks gabungan. Selisih tahap 04 dan 05 memberi bukti churn pada contoh. Catat apa yang masih perlu diketahui sebelum menyebutnya bloat berlebihan.

## 2. Baca rencana dan biaya tulis

`EXPLAIN` menampilkan rencana serta estimasi. `EXPLAIN ANALYZE` menjalankan perintah dan menampilkan pengamatan nyata. Skrip memakai bentuk ANALYZE pada SELECT di fixture. Bandingkan node rencana, baris aktual, filter, dan buffers sebelum serta sesudah indeks. PostgreSQL boleh memilih rencana berbeda berdasarkan statistik, ukuran, dan konfigurasi. Prediksi cara pilihan berubah jika kueri mencari semua ruang sepanjang tahun.

Indeks membantu sebagian pembacaan dengan biaya penyimpanan dan pembaruan. Kolom filter utama pada percobaan adalah ruang lalu tanggal. Untuk query yang mencari semua ruang berdasarkan tanggal, uji susunan alternatif. Tulis hasil, ukuran indeks, kondisi cache, dan usulan berdasarkan beban baca serta tulis. Gabungkan pengukuran [rencana query](../03-transaksi-dan-indeks/TEORI.md), N+1, pagination, dan koneksi dari [relasi dan query](../02-relasi-dan-query/TEORI.md) serta [akses ORM](../05-orm/TEORI.md).

## 3. Pisahkan penyebab dan tindakan

| Gejala | Bukti yang dibutuhkan | Respons yang dapat diuji |
| --- | --- | --- |
| Jumlah baris naik seiring penggunaan | Baris per periode, ukuran payload, ukuran heap dan pertumbuhan total | Perkirakan kapasitas, evaluasi retensi per kelas data, dan uji arsip sebelum memindahkan |
| Heap membesar pada jumlah baris relatif tetap | Frekuensi update/deletes, estimasi dead tuples, transaksi lama, statistik autovacuum | Uji beban serupa pada database latihan, periksa pemeliharaan dan transaksi yang masih terbuka |
| Ukuran indeks naik tanpa perbaikan query terukur | Ukuran tiap indeks, rencana query, statistik penggunaan, kendala unik atau referensi yang bergantung padanya | Uji perubahan indeks di salinan, ukur jalur baca/tulis dan kompatibilitas |
| Disk bertambah sementara ukuran tabel relatif tetap | Ukuran dan retensi log, WAL, dump, salinan, arsip serta cadangan | Tentukan batas dan kebijakan berbeda per jenis. Uji pemulihan sebelum memperpendek retensi cadangan |
| Banyak permintaan membuat aplikasi lambat | Waktu antre koneksi, jumlah query per permintaan, distribusi latensi, penggunaan CPU dan I/O | Uji ukuran batch, pagination stabil, query set-based, dan batas pool sebelum menambah koneksi |

`VACUUM` normal menyediakan ruang yang bisa dipakai kembali dan mendukung pemeliharaan internal. Ukuran file dapat tetap tinggi. Autovacuum mengerjakannya sesuai ambang dan jadwal. Statistik perlu ditafsirkan bersama workload serta lamanya transaksi. Pada tabel permanen dalam klaster latihan, bandingkan keadaan sebelum dan sesudah pemeliharaan yang diperbolehkan. Fixture sementara dan transaksional di atas mengisolasi pengamatan ukuran dari eksperimen autovacuum; jangan menggunakannya untuk menilai jadwal autovacuum. [Routine Vacuuming](https://www.postgresql.org/docs/18/routine-vacuuming.html), [Database Object Size Functions](https://www.postgresql.org/docs/18/functions-admin.html#FUNCTIONS-ADMIN-DBSIZE), [Using EXPLAIN](https://www.postgresql.org/docs/18/using-explain.html).

## 4. Ambil keputusan retensi dan siapkan pemulihan

Data aktif dipakai untuk operasi. Arsip menyimpan data yang masih harus bisa diakses dan memiliki proses pembacaan teruji. Backup mendukung pemulihan titik atau salinan, dengan hak dan retensi tersendiri. Replika menerima perubahan dan bisa meneruskan penghapusan yang keliru. Rancang pemulihan dan verifikasi data terpisah. Beri catatan tentang integritas referensi, tujuan produk, privasi, retensi, akses revisi, serta orang yang menyetujui perubahan.

Sebagai contoh latihan, disk efektif memiliki ruang kosong 24 GiB setelah menyisakan 6 GiB untuk lonjakan. Jika total penyimpanan tumbuh 0,8 GiB per hari, estimasi 30 hari sebelum ruang yang dialokasikan habis. Tulis asumsi, rerata dua periode, dan ambang peninjauan sebelum 30 hari. Uji skenario hari sibuk dan perubahan kebijakan retensi. Saat data dikelola menurut rentang tanggal, coba [partisi dan arsip](retensi.sql). Sharding mengubah cara partisi data lintas server dan menambah biaya distribusi, konsistensi, dan pemulihan. Uji pilihan yang lebih kecil dengan kebutuhan dan data yang sama.

**Mandiri** · Rancang kasus log transaksi dengan update berulang dan payload lebih panjang. Jelaskan apa yang membesar, bandingkan dua rencana query, dan pilih kebijakan retensi. Buat simulasi pemindahan batch pada data sintetis dengan transisi yang bisa diulang. Mulai dengan salin dan verifikasi hitungan serta sampel sebelum merancang penghapusan. Buktikan restore untuk arsip yang masih dibutuhkan, lalu catat estimasi kapasitas dan keadaan yang mengharuskan tinjauan ulang. Ikuti [praktik pemulihan](TEORI.md).
