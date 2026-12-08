# 05 — Final Project · Paket uji papan informasi

Panitia acara menerima berkas label maksimal empat byte UTF-8. Mereka ingin tanda siap di terminal dan prosedur agar operator lain dapat mengulang pemeriksaan pada data baru.

**Prasyarat** · [02.01 — Path](01-file-dan-terminal/TEORI.md), [02.02 — PID](02-proses-dan-memori/TEORI.md), [02.03 — UTF-8](03-bit-byte-dan-teks/TEORI.md), dan [Mini Project](04-mini-project.md).

## Kebutuhan

Buat pekerjaan di `02-komputer-dan-terminal/papan-saya`. Dari berkas kosong, tulis `siap.js` dan `CARA-UJI.md`. Jika folder sudah berisi pekerjaanmu, buka dan gunakan salinan terpisah untuk mengulang dari nol. Operator perlu melihat `Papan informasi siap.` pada baris pertama dan PID sebagai bilangan pada baris kedua agar sesi eksekusi bisa dikenali. Gunakan data fiktif, Node.js, dan perintah shell yang telah dipelajari. Perintah proyek bisa diulang tanpa dependensi tambahan, dan berpindah folder kerja tidak mengubah isi program atau label.

### Aturan label

Satu label harus berisi setidaknya satu karakter selain spasi pada satu baris, tanpa newline, dengan ukuran 1–4 byte UTF-8. File kosong diabaikan. File yang hanya berisi newline ditolak meskipun ukurannya satu byte, karena kontrak mengharuskan teks label. Ukur dengan `wc -c`. Jika perintah gagal membuka file, perbaiki path sebelum mengambil keputusan.

| Nama berkas | Data | Hasil yang diharapkan |
| --- | --- | --- |
| `label-ok.txt` | `OK` tanpa newline. | 2 byte dan diterima. |
| `label-lampau.txt` | `Aéé` tanpa newline, setiap `é` berupa U+00E9. | 5 byte dan melampaui batas. |
| `label-kosong.txt` | Berkas ada dan tidak berisi byte. | 0 byte dan diabaikan. |
| `label-tepat.txt` | Label pilihanmu tanpa newline, tepat empat byte. | 4 byte dan diterima. |

Pada salinan, ukur file yang hanya memuat newline dan jelaskan mengapa hasil hitung byte belum cukup untuk menerima label. Panduan harus membedakan path, perintah, output, dan penjelasan angka.

## Tahapan dan pemeriksaan

1. Tetapkan lokasi berkas, prediksi output dan jumlah byte sebelum menulis kode.
2. Bangun paket, jalankan dari dua folder, dan uji semua baris tabel. Catat hasil dan PID yang benar-benar muncul.
3. Simulasikan satu salah ketik path atau format byte. Catat gejala, satu hipotesis, dan hasil setelah memperbaikinya.
4. Gunakan `CARA-UJI.md` dari workspace yang baru dibuka. Periksa setiap path dan tautan. Jelaskan apa yang tetap ada setelah proses berhenti. Di panduan, cantumkan prasyarat, titik awal setiap perintah, tabel prediksi dan hasil aktual, serta satu gejala dan perbaikannya.

Tes berikut menjalankan program milikmu dari dua folder dan memeriksa empat data uji. Jalankan dari akar akademi setelah menulis berkas dan mencoba perintah sendiri.

~~~sh
node --test 02-komputer-dan-terminal/uji-papan.test.mjs
~~~

Tes menghitung byte sebenarnya dan membandingkan PID tercetak dengan ID proses yang dijalankan. Periksa jalur diagnosis, isi panduan, dan penjelasan tentang proses secara manual. Rubrik menilai penalaran itu bersama bukti pengamatan.

## Rubrik

Beri satu poin masing-masing untuk perintah dari dua folder, penjelasan proses yang cocok dengan pengamatan, tabel uji termasuk batas dan kasus kosong, diagnosis yang dapat diulang, dan panduan yang bisa diikuti. Simpan bukti serta tingkat bantuan di [jurnal](../30-progres-belajar/JURNAL.md). Ulangi bagian yang tidak mendapat poin.

**Langkah berikutnya** · [Evaluasi Modul 02](EVALUASI.md).
