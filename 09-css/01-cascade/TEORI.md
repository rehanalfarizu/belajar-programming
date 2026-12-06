# 09.01 — Buktikan aturan CSS yang menang

**Prasyarat** · [Final Project HTML](../../08-html/05-final-project.md).

Dalam aturan `.catatan { color: #334155; }`, selector memilih elemen, properti menunjuk aspek yang diubah, titik dua memisahkan properti dan nilai, dan titik koma menutup deklarasi. Aturan ditulis di stylesheet dan dihubungkan dengan `link`. Browser mencari aturan yang cocok dan menyelesaikan konflik melalui cascade.

## Tutorial kecil — Dua aturan untuk satu teks

Buat `kegiatan-saya.html` dan `gaya-saya.css` di `09-css/01-cascade`. Tautkan CSS memakai `<link rel="stylesheet" href="gaya-saya.css">` dalam `head`. Tulis paragraf `class="catatan penting"` di `body`. Tetapkan warna umum pada `body` dan periksa pewarisan pada paragraf tanpa kelas. Tambahkan `.catatan { color: #334155; }` kemudian `.penting { color: #9f1239; }`. Prediksi pemenang jika kedua kelas cocok dan specificity sama. Di DevTools pilih paragraf, cek panel Styles dan nilai Computed.

Tambahkan `.catatan.penting { color: #0f766e; }` di atas aturan kelas tunggal. Sekarang selector dua kelas lebih spesifik dalam origin, importance, dan layer yang sama. Ulangi dengan menukar urutan aturan dua kelas yang sama. Angka specificity membandingkan ID, kelas atau atribut atau pseudo-class, lalu nama elemen. Cascade juga memperhitungkan origin, `!important`, dan layer sebelum specificity. Uji `:focus-visible` pada tautan dan `::first-line` pada paragraf untuk membedakan pseudo-class dan pseudo-element.

**Debugging** · Ubah satu nama kelas di HTML tapi pertahankan CSS. Temukan aturan hilang di Styles, cocokkan nama, dan periksa lagi. Buktikan properti seperti `border` tidak ikut diturunkan dari induk seperti `color`.

**Mandiri** · Pilih tiga perhatian visual untuk berita singkat, gunakan kelas, atribut, dan fokus, lalu catat urutan kemenangan dua aturan yang bersaing. Selesai jika prediksi dan Computed cocok. Bandingkan dengan [contoh](contoh.html). Jalankan `node --test 09-css/01-cascade/uji.test.mjs`.

**Langkah berikutnya** · [09.02 — Ubah ukuran dan posisi kotak](../02-layout/TEORI.md).

**Rujukan** · [R50](../../.internal/research/REFERENSI.md#r50), [R54](../../.internal/research/REFERENSI.md#r54).
