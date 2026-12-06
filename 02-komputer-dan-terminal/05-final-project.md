# 05 — Final Project · Paket uji papan informasi

Panitia acara menerima berkas label maksimal empat byte UTF-8. Mereka ingin tanda siap di terminal dan prosedur agar operator lain dapat mengulang pemeriksaan pada data baru.

## Kebutuhan

Buat pekerjaan di folder baru `02-komputer-dan-terminal/papan-saya`. Dari berkas kosong, tulis `siap.js` dan `CARA-UJI.md`. Baris pertama output program harus `Papan informasi siap.`. Baris kedua harus mengandung PID Node sebagai bilangan agar dua eksekusi bisa dibedakan. Buat dua berkas label terpisah dan ukur byte dari terminal macOS. Gunakan data fiktif, Node.js, dan perintah shell dari modul ini.

| Masukan contoh | Kondisi | Hasil yang diharapkan |
| --- | --- | --- |
| `OK` | Teks biasa tanpa newline. | Dua byte dan diterima. |
| `Aéé` | Masing-masing `é` adalah U+00E9. | Lima byte dan melampaui batas. |
| Teks kosong | Berkas ada dan tidak berisi byte. | Nol byte. Abaikan label kosong. |
| Label yang kamu pilih | Tepat empat byte. | Diterima. |

Perintah menjalankan file perlu bekerja dari akar akademi dan folder `papan-saya`. Panduan harus membedakan path, perintah, output, dan penjelasan angka. Jelaskan juga apa yang akan terjadi jika file kosong diganti dengan file yang hanya memuat newline.

## Tahapan dan pemeriksaan

1. Tetapkan lokasi berkas, prediksi output dan jumlah byte sebelum menulis kode.
2. Bangun paket, jalankan dari dua folder, dan uji semua baris tabel. Catat hasil dan PID yang benar-benar muncul.
3. Simulasikan satu salah ketik path atau format byte. Catat gejala, satu hipotesis, dan hasil setelah memperbaikinya.
4. Gunakan `CARA-UJI.md` dari workspace yang baru dibuka. Periksa setiap path dan tautan. Jelaskan apa yang tetap ada setelah proses berhenti.

## Rubrik

Beri satu poin masing-masing untuk perintah dari dua folder, penjelasan proses yang cocok dengan pengamatan, tabel uji termasuk batas dan kasus kosong, diagnosis yang dapat diulang, dan panduan yang bisa diikuti. Simpan bukti serta tingkat bantuan di [jurnal](../30-progres-belajar/JURNAL.md). Ulangi bagian yang tidak mendapat poin.

**Langkah berikutnya** · [Evaluasi Modul 02](EVALUASI.md).
