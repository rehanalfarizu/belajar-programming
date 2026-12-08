# 05 — Final Project · Seleksi buku untuk rak baca

Perpustakaan komunitas perlu menyaring buku untuk rak baca. Satu daftar catatan berisi kode buku, genre, dan jumlah eksemplar tersedia. Petugas menentukan satu genre dan ambang minimum. Alat harus memberi daftar kode yang dapat dipilih dan jumlah eksemplar dari buku terpilih.

## Kontrak

Mulai dari `seleksi-saya.js` dan `BUKTI-SELEKSI-SAYA.md` dalam folder baru `04-logika-dan-problem-solving/seleksi-saya`. Gunakan `.js`, Node.js, dan data yang ditulis langsung seperti latihan sebelumnya. Kode buku string unik, genre string dan dicocokkan persis, ambang minimum serta jumlah eksemplar adalah bilangan bulat nonnegatif. Pilih buku dengan genre yang cocok dan jumlah **minimal** sebesar ambang. Pertahankan urutan dan data awal. Laporkan daftar kode dan total, termasuk daftar kosong dengan total nol. Cara menampilkan JSON atau format keluaran lain boleh kamu pilih dan dokumentasikan. Gunakan satu fungsi yang mengembalikan ringkasan agar mudah diuji.

Data uji contoh adalah `A1` genre `Sains` stok 2, `B2` genre `Fiksi` stok 7, `A2` genre `Sains` stok 4, dan `A3` genre `Sains` stok 0.

| Genre | Ambang | Data | Kode yang diharapkan | Total |
| --- | --- | --- | --- | --- |
| `Sains` | 2 | Contoh | `A1`, `A2` | 6 |
| `Sains` | 3 | Contoh | `A2` | 4 |
| `Sains` | 0 | Contoh | `A1`, `A2`, `A3` | 6 |
| `sains` | 0 | Contoh | Kosong | 0 |
| `Sains` | 0 | Daftar kosong | Kosong | 0 |

**Kualitas** · Keluaran dua kali untuk data yang sama harus setara, dan pemanggil tetap dapat memakai daftar awal. Pilih nama yang membedakan kode, stok buku, dan total. Catat kontrak format supaya pemeriksa lain bisa menambah skenario.

**Variasi mandiri** · Petugas ingin melihat buku yang harus dibeli. Pada salinan, gunakan ambang eksklusif untuk memilih stok yang lebih kecil dari target. Prediksi bagaimana hasil berubah untuk stok sama dengan target, ulangi dengan ambang nol, dan jelaskan perubahan invarian pada kedua versi.

## Tahapan dan verifikasi

1. Tulis input, proses, output, pseudocode, dan satu pernyataan yang harus benar sesudah setiap putaran. Buat jejak minimal untuk kasus pertama.
2. Implementasikan, lalu jalankan `node 04-logika-dan-problem-solving/seleksi-saya/seleksi-saya.js`. Cocokkan kelima kasus. Tambahkan satu tes otomatis sederhana untuk tiap jenis kegagalan yang dapat kamu jelaskan.
3. Pilih satu perubahan keliru, misalnya ambang eksklusif. Gunakan satu kasus minimum yang menangkapnya. Catat keluaran sebelum dan sesudah perbaikan. Periksa juga urutan hasil serta data awal.
4. Dokumentasikan cara menjalankan, menambah data uji, dan membaca laporan. Jelaskan satu konsekuensi jika kebijakan pencocokan genre berubah.

## Evaluasi

Beri satu poin tiap bukti. Kerjakan ulang bagian yang belum terpenuhi.

- Perilaku benar pada kelima kasus dan satu kasus buatan sendiri.
- Jejak dan invarian cocok untuk setiap putaran dalam satu kasus.
- Kasus penyangkal membedakan dua perlakuan batas. Bukti mencakup hasil salah dan perbaikan.
- Data awal tetap, urutan keluaran benar, petunjuk dapat diikuti, dan alasan keputusan bisa kamu jelaskan.
- Catat prediksi, hasil, dan tingkat bantuan di [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Modul 05 — JavaScript lanjutan](../05-javascript-lanjutan/00-panduan.md).
