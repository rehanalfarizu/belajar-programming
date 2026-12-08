# 14.03 — Jaga perubahan dengan transaksi dan indeks

**Prasyarat** · [14.02](../02-relasi-dan-query/TEORI.md). Pakai dua terminal untuk kerja konkurensi.

## Model mental — Jaga satu invarian saat dua pemanggil berjalan

Satu pembacaan kapasitas diikuti penulisan terpisah dapat memakai data yang sudah berubah. Pilih pembaruan atomik untuk satu baris atau transaksi ketika beberapa baris harus berubah bersama. Jika satu perubahan gagal, data akhir harus memenuhi invarian. Pada dua terminal, catat ID koneksi dengan `SELECT pg_backend_pid()`. Pada terminal A, ambil lock baris dan tahan transaksi sejenak. Pada terminal B, pakai batas tunggu pada fixture agar gejala dapat dibandingkan. Setelah A rollback, ulangi operasi B dan buktikan keberhasilan. Gunakan urutan perolehan lock yang konsisten ketika memegang lebih dari satu baris.

Pooling membatasi dan menggunakan kembali koneksi server. Ukur waktu menunggu koneksi serta waktu query secara terpisah. Satu transaksi harus memakai koneksi yang sama dari awal sampai commit atau rollback. Kembalikan koneksi ke pool dalam jalur sukses dan gagal. Bila retry transaksi diperlukan, ulangi seluruh operasi sesuai kontrak dan pastikan efek eksternal dapat ditangani.

## Tutorial kecil — Uji batas transaksi

`BEGIN` memulai satu rangkaian. `COMMIT` membuat hasil terlihat sesuai tingkat isolasi; `ROLLBACK` membatalkan perubahan. ACID merujuk pada atomisitas, konsistensi terhadap invariant, isolasi operasi, dan durabilitas perubahan yang sudah commit sesuai konfigurasi. Kondisi `UPDATE ... WHERE capacity >= 2` menggabungkan pemeriksaan batas dan perubahan dalam satu statement. Tunjukkan jumlah baris yang diubah sebelum melanjutkan operasi yang bergantung padanya.

Ketik transaksi latihan dengan satu perubahan dan `ROLLBACK`. Buktikan nilai sesudahnya sama. Pada dua terminal, A menjalankan `BEGIN; SELECT * FROM akademi14.rooms WHERE id=1 FOR UPDATE;`. B menetapkan `SET lock_timeout = '800ms';` dan mencoba `UPDATE` baris yang sama. Catat gejala sebelum A mengakhiri transaksi. `READ COMMITTED` dapat membaca snapshot baru di statement berikutnya; `REPEATABLE READ` mempertahankan snapshot transaksi. Untuk mengurangi risiko deadlock saat memakai dua baris, ambil lock dengan urutan id yang konsisten. Ketika transaksi perlu retry, tentukan apakah operasi aman diulang dari awal.

## Tutorial kecil — Bandingkan scan dan index

```sh
psql -X -v ON_ERROR_STOP=1 -f 14-database-engineering/03-transaksi-dan-indeks/transaksi.sql
```

Fixture sintetis membentuk tabel sementara. Bandingkan `EXPLAIN (ANALYZE, BUFFERS, TIMING OFF)` sebelum dan sesudah indeks `category,event_at`. `EXPLAIN` membaca rencana. `ANALYZE` menjalankan query, sehingga untuk mutasi lakukan hanya dalam lingkungan latihan dan pahami rollback. Catat node scan, estimasi dan jumlah aktual. Index memiliki biaya penyimpanan, penulisan dan pemeliharaan. Pada query mengambil sebagian besar tabel, sequential scan bisa lebih murah.

**Mandiri** · Uji pemindahan dua kursi ketika kapasitas asal kurang, serta dua permintaan yang bersaing pada baris sama. Bandingkan rencana query yang menyaring satu nilai dan banyak nilai. Selesai jika kamu punya bukti batas transaksi, hasil hitung, dan alasan untuk menambah atau melepas satu index. Bandingkan koneksi satu-per-request dengan pool yang dibatasi.

**Langkah berikutnya** · [14.04 — Ukur pertumbuhan dan uji pemulihan](../04-pertumbuhan-dan-pemulihan/TEORI.md).

**Rujukan** · [R55](../../.internal/research/REFERENSI.md#r55), [rencana query PostgreSQL](https://www.postgresql.org/docs/18/using-explain.html).
