# 05 — Final Project · Kartu informasi bengkel

Bengkel komunitas membutuhkan program kecil yang menampilkan informasi pembukaan di terminal. Anggota baru juga harus dapat menjalankannya dengan membaca catatanmu.

**Prasyarat** · Kamu dapat membuat dan menjalankan [program pertama](02-program-pertama.md), membuat [tautan Markdown](markdown-jurnal.md), dan membuktikan keluaran [Mini Project](04-mini-project.md).

## Briefing

Buat `kartu-bengkel-saya.js` dan `PETUNJUK-BENGKEL-SAYA.md` dari berkas kosong di `01-orientasi`. Program menerima data melalui teks yang kamu tulis di sumber dan menghasilkan tiga baris pada satu kali eksekusi. Gunakan Node.js dan JavaScript dasar yang telah dipelajari.

Anggota bengkel perlu menemukan nama, waktu buka, dan instruksi tanpa membaca kode. Kebutuhan fungsionalnya ialah menampilkan tiga informasi itu dalam urutan tetap. Kebutuhan kualitasnya ialah petunjuk yang bisa diulang dari akar akademi melalui satu perintah, memakai Node.js yang telah disiapkan. Simpan waktu sebagai teks sesuai format contoh. Ketika instruksi kosong, pertahankan baris ketiga agar susunan keluaran konsisten.

| Posisi | Data contoh | Output untuk data contoh |
| --- | --- | --- |
| 1 | Nama bengkel `Bengkel Roda` | `Bengkel Roda` |
| 2 | Waktu `08.30` | `Buka: 08.30` |
| 3 | Instruksi `Bawa pompa.` | `Bawa pompa.` |

Pertahankan urutannya. Kedua berkas harus bisa ditemukan dari workspace. Catatan Markdown harus berisi satu judul, tautan relatif yang membuka program, perintah yang dapat dijalankan dari akar akademi, dan satu contoh keluaran. Gunakan data fiktif.

## Tahapan dan penerimaan

1. Tulis kontrak tiga baris dan tentukan bagian yang akan berubah saat waktu atau pesan berubah.
2. Bangun program dan jalankan dengan `node 01-orientasi/kartu-bengkel-saya.js`. Uji kasus contoh. Ubah jam menjadi `09.00`, lalu periksa bahwa hanya baris kedua berubah.
3. Uji kasus tepi dengan teks instruksi kosong. Kriteria ceknya adalah baris ketiga kosong dan dua baris awal tetap sama. Tulis alasan jika prompt shell membuat baris kosong sulit dikenali. Kembalikan data awal dan uji lagi.
4. Buka preview catatan. Ikuti tautan dan perintah dari catatan itu untuk memastikan orang lain dapat mengulanginya. Catat satu masalah saat mencoba dari awal dan bukti perbaikannya.

## Evaluasi

Beri satu poin per bukti. Ulangi bagian yang belum mendapat poin sebelum melanjutkan.

- Tiga baris cocok untuk data awal dan variasi, termasuk kasus teks kosong.
- Kode dibuat sendiri. Kamu dapat menjelaskan `.js`, `node`, `console.log`, dan alasan urutannya.
- Catatan Markdown bisa dipakai untuk menemukan berkas dan mengulang eksekusi.
- Catatan [jurnal](../30-progres-belajar/JURNAL.md) memuat prediksi, hasil, perubahan, dan tingkat bantuan.

**Langkah berikutnya** · [Modul 02 — Komputer dan terminal](../02-komputer-dan-terminal/00-panduan.md).
