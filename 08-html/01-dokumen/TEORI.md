# 08.01 — Bangun dokumen HTML dengan struktur dan metadata

**Prasyarat** · [Final Project Modul 07](../../07-git-dan-github/06-final-project.md). Gunakan VS Code dan browser.

HTML menjelaskan makna serta hubungan konten. Tanda `<` dan `>` membungkus tag. Atribut seperti `lang="id"` memberi pengaturan tambahan. Tag penutup memakai `/` sebelum nama. Browser membaca teks dan membentuk pohon node. Sebagian elemen, seperti `meta`, kosong dan tidak punya tag penutup.

## Tutorial kecil — Dari teks menjadi halaman

1. Buat `ruang-saya.html` di folder `08-html/01-dokumen`. Ketik `<!doctype html>`, lalu buat elemen `html` dengan `lang="id"`. Deklarasi awal memilih mode standar. Atribut bahasa membantu browser dan teknologi bantu mengenali bahasa utama.
2. Dalam `html`, buat `head` diikuti `body`. Dalam `head`, tulis `<meta charset="utf-8">` dan `<title>Ruang Baca Bersama</title>`. Judul ini tampil di tab. Tambahkan `<meta name="viewport" content="width=device-width, initial-scale=1">` sebagai dasar layout layar sempit.
3. Dalam `body`, tulis `header` dengan `h1`, `main` untuk konten utama, dan `footer` untuk informasi akhir. Masukkan satu `section` berisi `h2` serta `p`. Simpan dan buka berkas melalui **File → Open File** pada browser, atau jalankan `open 08-html/01-dokumen/ruang-saya.html` di macOS.
4. Prediksi apa yang berubah ketika mengubah `title` dan apa yang berubah ketika mengubah `h1`. Uji keduanya. Tambahkan `meta name="description"` di `head`, lalu periksa sumber. Deskripsi memberikan ringkasan yang bisa dipakai mesin pencari. Posisi hasil pencarian bergantung pada banyak faktor.

Tulis jejak `head → metadata/tab` dan `body → konten halaman`, lalu buka [pembanding](contoh.html). Tambahkan bagian Aturan sebagai daftar `ul` dengan dua `li`. Hapus satu `</li>` atau `</section>` pada salinan, buka DevTools tab Elements dan bandingkan pohon hasil dengan teks sumber. Browser bisa memulihkan sebagian kesalahan. Periksa struktur yang terbentuk sebelum menyimpulkan markup benar.

**Mandiri** · Buat halaman pengumuman benda hilang yang memakai satu `h1`, dua `h2` dengan urutan benar, daftar benda fiktif, judul tab berbeda dari nama berkas, deskripsi singkat, dan `lang`. Cek layar sempit serta sumber. Selesai jika kamu dapat menjelaskan struktur, tujuan metadata, dan perbedaan sumber dengan DOM. Jalankan pemeriksaan contoh `node --test 08-html/01-dokumen/uji.test.mjs`.

**Langkah berikutnya** · [08.02 — Buat navigasi, gambar, dan tabel data](../02-navigasi-dan-data/TEORI.md).

**Rujukan** · [R26](../../.internal/research/REFERENSI.md#r26), [R49](../../.internal/research/REFERENSI.md#r49).
