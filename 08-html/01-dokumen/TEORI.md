# 08.01 — Bangun dokumen HTML dengan struktur dan metadata

**Prasyarat** · [Final Project Modul 07](../../07-git-dan-github/06-final-project.md). Gunakan VS Code dan browser.

HTML menjelaskan makna serta hubungan konten. Tanda `<` dan `>` membungkus tag. Atribut seperti `lang="id"` memberi pengaturan tambahan. Tag penutup memakai `/` sebelum nama. Browser membaca teks dan membentuk pohon node. Sebagian elemen, seperti `meta`, kosong dan tidak punya tag penutup.

## Dari berkas ke halaman

HTML adalah bahasa markup. Markup menandai peran konten, sehingga browser tahu mana judul, paragraf, daftar, tautan, dan bagian utama. Pada satu halaman, HTML menyediakan struktur, CSS mengatur cara struktur tampil, dan JavaScript menambahkan perilaku. Fungsi JavaScript dapat membaca dan mengubah DOM, yaitu representasi dokumen sebagai pohon objek di memori. File dari editor adalah sumber yang dibaca. DOM adalah hasil baca browser yang kemudian bisa berubah.

Ketika sebuah URL diakses, server mengirim respons yang dapat berisi HTML. Browser memakai tipe media dan encoding, mengurai tag dan teks, lalu membangun DOM. Berkas lokal bisa dibuka tanpa server. Untuk HTML sederhana, browser tetap melakukan penguraian. Ketika berkas ditulis dalam UTF-8, `meta charset="utf-8"` di awal `head` menyatakan cara membaca byte. Uji kata `café` dan sebuah simbol seperti `©` untuk memeriksa hasil. Jika huruf menjadi karakter pengganti, periksa encoding saat menyimpan dan saat membaca. Mengubah warna dengan CSS tidak memulihkan byte yang sudah salah dibaca.

## Tata bahasa, susunan, dan semantik

```html
<section>
  <h2>Jam buka</h2>
  <p>Senin sampai Jumat.</p>
</section>
```

Tag awal `<section>` menandai awal elemen. Tag akhir `</section>` menutupnya. Elemen mencakup tag serta konten di antara keduanya. Tag awal, nama atribut, dan nilai atribut memiliki fungsi berbeda. Pada `<html lang="id">`, `html` adalah nama elemen dan `lang` adalah atribut yang menyatakan bahasa. Tanda kutip membatasi nilai. Gunakan penulisan konsisten meski HTML memperbolehkan beberapa variasi.

`h2` dan `p` adalah saudara di dalam `section`. Penyarangan menentukan siapa induk setiap bagian dan elemen mana yang boleh dimasukkan. `img`, `meta`, `br` dan `input` adalah void elements dengan struktur khusus. Tulis `<img ...>` tanpa tag penutup. Gunakan `&lt;` jika ingin teks menampilkan tanda kurang dari, dan `&amp;` untuk tanda ampersand yang dimaksud sebagai karakter.

Pilih elemen untuk maknanya bagi pembaca. `main` mengidentifikasi konten utama, `nav` menandai kumpulan navigasi utama, dan heading menyusun tingkat topik. Untuk latihan mulai dengan satu `h1` dan `h2` untuk bagian langsung di bawahnya. `section` mengelompokkan topik, `article` cocok ketika isi bisa berdiri sendiri, dan `div` memberi pengelompokan umum. Daftar tanpa urutan memakai `ul`, urutan langkah memakai `ol`, dan setiap butir memakai `li`. `strong` menandai pentingnya teks, sedangkan `em` memberi tekanan. Tampilan default berguna sebagai petunjuk awal. Gunakan CSS nanti jika membutuhkan ukuran visual tertentu.

Browser memakai aturan pemulihan saat tag hilang atau tersarang keliru. Karena itu, halaman bisa tampak benar sementara DOM berubah. Buka View Source untuk melihat sumber dan Elements untuk memeriksa struktur hasil penguraian. Sebelum mengubah apa pun, prediksi di cabang mana elemen baru muncul.

## Tutorial kecil — Dari teks menjadi halaman

1. Buat `ruang-saya.html` di folder `08-html/01-dokumen`. Ketik `<!doctype html>`, lalu buat elemen `html` dengan `lang="id"`. Deklarasi awal memilih mode standar. Atribut bahasa membantu browser dan teknologi bantu mengenali bahasa utama.
2. Dalam `html`, buat `head` diikuti `body`. Dalam `head`, tulis `<meta charset="utf-8">` dan `<title>Ruang Baca Bersama</title>`. Judul ini tampil di tab. Tambahkan `<meta name="viewport" content="width=device-width, initial-scale=1">` sebagai dasar layout layar sempit.
3. Dalam `body`, tulis `header` dengan `h1`, `main` untuk konten utama, dan `footer` untuk informasi akhir. Masukkan satu `section` berisi `h2` serta `p`. Simpan dan buka berkas melalui **File → Open File** pada browser, atau jalankan `open 08-html/01-dokumen/ruang-saya.html` di macOS.
4. Prediksi apa yang berubah ketika mengubah `title` dan apa yang berubah ketika mengubah `h1`. Uji keduanya. Tambahkan `meta name="description"` di `head`, lalu periksa sumber. Deskripsi memberikan ringkasan yang bisa dipakai mesin pencari. Posisi hasil pencarian bergantung pada banyak faktor.

Tulis jejak `head → metadata/tab` dan `body → konten halaman`, lalu buka [pembanding](contoh.html). Tambahkan bagian Aturan sebagai daftar `ul` dengan dua `li`. Pada salinan, letakkan `<ul>` di dalam `<p>` seolah menjadi bagian paragraf. Prediksi pohonnya, lalu periksa Elements. Browser biasanya menutup paragraf sebelum daftar dan memindahkan daftar menjadi saudara. Pulihkan dengan menaruh daftar setelah paragraf. Catat alasan perbaikan berdasarkan DOM.

**Mandiri** · Buat halaman pengumuman benda hilang yang memakai satu `h1`, dua `h2` dengan urutan benar, daftar benda fiktif, judul tab berbeda dari nama berkas, deskripsi singkat, dan `lang`. Cek layar sempit serta sumber. Selesai jika kamu dapat menjelaskan struktur, tujuan metadata, dan perbedaan sumber dengan DOM. Jalankan pemeriksaan contoh `node --test 08-html/01-dokumen/uji.test.mjs`.

**Langkah berikutnya** · [08.02 — Buat navigasi, gambar, dan tabel data](../02-navigasi-dan-data/TEORI.md).

**Rujukan** · [R26](../../.internal/research/REFERENSI.md#r26), [R49](../../.internal/research/REFERENSI.md#r49).

[HTML Standard · Sintaks](https://html.spec.whatwg.org/multipage/syntax.html).
