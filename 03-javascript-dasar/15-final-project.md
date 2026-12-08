# 15 — Final Project · Rekap pesanan panitia

Panitia ingin memeriksa biaya pesanan yang dicatat sebelum acara. Buat alat kecil yang dapat dijalankan oleh rekan panitia dari terminal dan dapat diuji dengan pesanan baru.

**Prasyarat** · [Fungsi](09-fungsi/TEORI.md), [array](10-array/TEORI.md), [object](11-object/TEORI.md), [pilihan kode](13-pilihan-switch/TEORI.md), dan [pemeriksaan otomatis sederhana](14-pemeriksaan-perilaku.md).

## Kebutuhan

Kerjakan di folder baru `03-javascript-dasar/rekap-saya`. Mulai dari berkas kosong `rekap.js` dan `CARA-PAKAI.md`. Gunakan Node.js, nilai JavaScript, fungsi, array, object, kondisi, dan perulangan. Data dimasukkan melalui kode sumber. Simpan detail setiap item berupa nama, harga satuan, dan jumlah. Harga dan jumlah adalah bilangan bulat nonnegatif. Ongkir ditentukan oleh kode `ambil` (0 rupiah) dan `antar` (5.000 rupiah). Kode lain menghasilkan satu baris `Cara penerimaan tidak dikenal.` dan menghentikan laporan.

Untuk pesanan sah, tampilkan `Unit`, `Subtotal`, serta `Total` pada tiga baris dalam format `Unit: 3` tanpa pemisah ribuan. Hitung biaya dari data dan pertahankan data pesanan. Sebuah daftar kosong mempunyai ongkir nol. Buat satu fungsi yang mengembalikan hasil agar pengujian perhitungan dapat dilakukan di luar kode yang mencetak. Batas input biaya item dan kuantitas masing-masing 1 juta, dengan paling banyak 100 item.

**Kebutuhan kualitas** · Operator harus bisa menjalankan ulang proyek dan memeriksa kasus baru melalui catatan yang sama. Pisahkan penghitungan dari pencetakan supaya pengujian aturan tidak bergantung pada posisi setiap baris terminal. Simpan masukan sebagai data fiktif dan jalankan dengan alat yang diperkenalkan pada modul ini.

| Kasus | Data | Unit | Subtotal | Total |
| --- | --- | --- | --- | --- |
| Aturan antar | Dua buku seharga 7000 dan satu kartu seharga 2000, `antar` | 3 | 16000 | 21000 |
| Aturan ambil | Data item yang sama, `ambil` | 3 | 16000 | 16000 |
| Kosong | Daftar kosong, `antar` | 0 | 0 | 0 |
| Nol pada item | Satu catatan kartu dengan jumlah 0, `ambil` | 0 | 0 | 0 |
| Kode salah | Data item yang sama dengan kasus pertama, `ANTAR` | Laporkan satu pesan kesalahan | | |
| Prioritas penolakan | Daftar kosong, `ANTAR` | Laporkan satu pesan kesalahan | | |

Pertahankan data item. Pada unit berjumlah nol, subtotal item adalah nol. Untuk daftar kosong, tetapkan ongkir nol setelah pemeriksaan kode. Pada daftar berisi item dan kode sah, gunakan tarif sesuai kode. Tulis hasil tafsiranmu sebelum membangun program dan jelaskan satu ketentuan yang akan kamu klarifikasi jika spesifikasi bisnis berubah.

## Tahapan dan pengujian

1. Catat masukan, keluaran, aturan, dan satu jejak nilai untuk dua item. Tetapkan juga aturan ketika data kosong dan kode salah terjadi bersamaan. Pesan kode salah berlaku terlebih dahulu.
2. Buat perhitungan dan antarmuka terminal. Jalankan dengan `node 03-javascript-dasar/rekap-saya/rekap.js` dari akar akademi. Cocokkan keluaran untuk semua kasus.
3. Siapkan pemeriksaan otomatis sederhana untuk sekurangnya satu kasus normal dan satu kasus batas. Demonstrasikan satu perbandingan gagal pada salinan dengan kesalahan biaya, pulihkan, lalu ulangi semua pemeriksaan.
4. Tulis `CARA-PAKAI.md` dengan perintah, lokasi masukan, data contoh, kasus tepi, bukti tes, dan satu keputusan tentang pembagian fungsi. Sertakan tautan relatif ke kode.

## Evaluasi

Beri satu poin untuk setiap bukti di bawah. Lengkapi semuanya sebelum melanjutkan.

- Perhitungan dan kode layanan benar, termasuk daftar kosong, jumlah nol, dan kode salah.
- Jejak nilai menjelaskan kapan penghitung dan subtotal berubah. Kamu bisa menjelaskan jalur cabang yang dilewati.
- Fungsi mengembalikan hasil untuk pengujian dan data awal tetap. Jelaskan dampak satu masukan yang berubah.
- Ada bukti kegagalan, perbaikan, dan pemeriksaan ulang. Panduan dapat diikuti dari akar akademi.
- Di [jurnal](../30-progres-belajar/JURNAL.md), catat tingkat bantuan dan satu percobaan variasi yang kamu kerjakan sendiri.

**Langkah berikutnya** · [Modul 04 — Logika dan pemecahan masalah](../04-logika-dan-problem-solving/00-panduan.md).
