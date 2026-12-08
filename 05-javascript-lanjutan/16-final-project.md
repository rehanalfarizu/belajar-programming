# Final Project — Laporan kuota ruang baca

Pengelola ruang baca perlu mencatat kuota dari sumber yang kadang gagal. Operator ingin melihat jumlah kursi yang tersisa dan riwayat hasil berhasil terbaru. Gunakan Node.js, ESM, respons fiktif, dan tes bawaan. Kerjakan dari berkas kosong di `05-javascript-lanjutan/laporan-saya`.

**Prasyarat** · [Modul](01-batas-modul/TEORI.md), [Promise](05-promise-dan-await/TEORI.md), [klasifikasi respons](12-fetch-dan-validasi/TEORI.md), dan [retensi](14-retensi-dan-memori/TEORI.md).

Buat `laporan.mjs` untuk modul inti, `demo.mjs` untuk hasil terminal, `laporan.test.mjs` untuk pemeriksaan karya sendiri, dan `README.md` untuk operator. Berikan nama ekspor dan bentuk hasil di README. Batas kualitas mencakup maksimal dua catatan per instance, pemulihan dari satu gagal tanpa memodifikasi histori, serta proses uji deterministik memakai loader palsu dan tanpa koneksi internet. Perintah dari akar akademi adalah `node 05-javascript-lanjutan/laporan-saya/demo.mjs` dan `node --test 05-javascript-lanjutan/laporan-saya/laporan.test.mjs`.

## Perilaku yang harus dibuktikan

Fungsi menerima loader asinkron dan label ruang. Loader dipanggil sekali per permintaan. Respons sukses memiliki badan JSON dengan properti `seats` yang berupa bilangan bulat aman nonnegatif. Pisahkan error jaringan, status, format JSON, dan data invalid melalui hasil terstruktur atau tipe kesalahan yang terdokumentasi. Isi mentah respons dan alasan jaringan yang tidak dikenal tetap menjadi detail internal.

Laporan sukses menampilkan label ruang tanpa spasi tepi serta angka kursi, termasuk nol. Simpan maksimum dua hasil sukses per instance dengan urutan waktu masuk. Snapshot memberi salinan data yang bisa diperiksa tanpa mengubah riwayat. Laporan gagal menjaga riwayat tetap sama dan memakai pesan pendek yang menunjukkan kategori kegagalan.

| Masukan | Hasil yang diharapkan |
| --- | --- |
| HTTP 200, `{"seats":0}`, label ` Ruang A ` | `Ruang A: 0 kursi`. Satu catatan keberhasilan. |
| HTTP 200, `{"seats":"0"}` | Gagal kategori data, jumlah riwayat tetap. |
| HTTP 200, `{` | Gagal kategori format, jumlah riwayat tetap. |
| HTTP 503, badan apa pun | Gagal kategori status, parsing tidak diperlukan. |
| Loader menolak Promise | Gagal kategori jaringan, jumlah riwayat tetap. |
| Tiga hasil sukses berturut-turut | Hanya dua hasil terakhir. Store kedua tetap kosong. |

## Tahapan dan rubrik

1. Tulis kontrak masukan keluaran dan diagram dependensi untuk adapter loader, aturan validasi, riwayat dan tampilan. Tentukan kapan bentuk fungsi biasa dan closure berguna.
2. Bangun fungsi untuk satu kasus sukses. Tuliskan tes yang akan memaksa implementasi membedakan nol dan string kosong. Masukkan kategori gagal satu per satu.
3. Demonstrasikan satu kegagalan tes yang sengaja kamu buat, koreksi, dan jalankan ulang semua kasus. Buat variasi yang mengambil dua snapshot sebelum dan setelah riwayat berubah.
4. Tulis README lokal dengan perintah eksekusi dan pengujian, data contoh, aturan riwayat, serta satu keputusan trade-off. Beri satu poin untuk setiap tabel kontrak terpenuhi, tes menangkap satu regresi, state yang bounded dan terpisah dapat dibuktikan, dan diagram serta langkah pakai dapat diikuti.
5. Simpan bukti dan tingkat bantuan di [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Evaluasi JavaScript lanjutan](EVALUASI.md).
