# 13.04 — Buktikan cache, antrean, upload dan webhook

**Prasyarat** · [13.03](../03-sesi-dan-izin/TEORI.md), koleksi, dan waktu UTC Modul 05.

## Model mental — Efek samping, kontrak dan pemulihan

OpenAPI mendeskripsikan interface. Petakan method, path, bentuk parameter, respons normal dan respons gagal ke tes asli. Baca implementasi dan dokumentasi secara berpasangan. Untuk operasi lambat, bedakan pekerjaan yang selesai saat permintaan berlangsung dengan pekerjaan yang masuk antrean. Jika memilih antrean, catat cara pengguna mengetahui hasil, semantik pengulangan, serta pemulihan worker.

Pada fixture lokal, buktikan webhook memvalidasi identitas pengirim dan bentuk data, serta mencatat satu efek ketika event ID yang sama dikirim ulang. Untuk cache, pilih data yang bisa tertinggal, pemilik invalidasi, dan waktu kembali membaca sumber. Ukur hit, miss, dan error dengan data setara sebelum mengubah infrastruktur.

## Tutorial kecil — Tentukan kapan cache masih sah

Buat cache satu record berisi `value` dan `until`. Kalau belum ada atau `until <= clock()`, baca sumber, simpan nilai, lalu perbarui batas. Pakai jam sintetik untuk uji `0`, `4999`, dan `5000`. Hitung panggilan sumber. Bandingkan TTL cache server dengan header Cache-Control yang memengaruhi penyimpanan oleh klien. Untuk data terpersonalisasi, tentukan kunci dan aturan privasi sebelum menyimpannya.

## Tutorial kecil — Jawab sebelum pekerjaan selesai

Buat queue dengan batas dan peta status. POST `/jobs` menaruh pekerjaan dan mengembalikan 202 dengan lokasi. Setelah satu worker memproses, GET pada lokasi mengembalikan status `done`. Pada contoh, tes memanggil fungsi worker secara langsung agar jaminan urutan mudah diamati. Pada layanan sungguhan, catat retry, perubahan tahan lama, backpressure dan pembatalan saat worker berhenti.

## Tutorial kecil — Batasi masukan dan data log

Contoh menerima unggahan byte teks sampai 1 KiB melalui `/notes` dan memeriksa decoding UTF-8. Mulai dari satu berkas fiktif, uji tipe yang salah dan 1025 byte. Formulir multipart membawa beberapa bagian dengan batas dan metadata masing-masing; gunakan parser streaming yang sesuai bila dibutuhkan. Pilih nama penyimpanan dari server, batasi ukuran dan tipe, dan jangan menulis ke path yang dibawa klien. Pemeriksaan selesai sebelum pengolahan lanjutan.

Webhook mengirim event dari layanan lain. [Contoh](operasi.mjs) memverifikasi HMAC terhadap badan asli, memeriksa waktu dan id, lalu menahan event berulang melalui deduplikasi. Event fiktif diberi waktu dari jam yang sama. Uji satu tanda tangan tidak sah, satu pengiriman sah, lalu ulangi id dan periksa satu efek. Catat metode, status, dan durasi. Jaga payload dan kredensial di luar log. Baca [OpenAPI](openapi.json) untuk melihat kontrak path/method/status yang dapat dibaca tooling.

**Mandiri** · Buat antrean laporan dengan status gagal, kebijakan retry terbatas, dan satu interval cache yang berbeda. Sertakan data contoh dan uji batas, kehabisan kapasitas, serta status absen. Tuliskan perbedaan operasi sinkron dan sinkronisasi data antarkerja. **Selesai jika** `node --test 13-backend-engineering/04-operasi-dan-kontrak/uji.test.mjs` lulus dan kamu dapat menerangkan bukti cache, batas sumber daya serta idempotensi.

**Langkah berikutnya** · [13.05 — Latih protokol dan NestJS](../05-protokol-dan-nest/TEORI.md).

**Rujukan** · [R30](../../.internal/research/REFERENSI.md#r30), [R41](../../.internal/research/REFERENSI.md#r41), [R43](../../.internal/research/REFERENSI.md#r43).
