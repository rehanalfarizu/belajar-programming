# 09.02 — Ubah ukuran dan posisi kotak

**Prasyarat** · [09.01](../01-cascade/TEORI.md).

## Tentukan kotak dan ruang yang perlu dikelola

Alur normal menempatkan kotak block seperti paragraf secara berurutan dan konten inline di baris teks. Perilaku `display` mengatur kotak elemen dan tata letak anaknya. Untuk daftar singkat, alur normal bisa cukup. Margin memisahkan kotak dari sekitar. Padding memberi ruang di dalamnya. Border menandai batas. Pilih `box-sizing` sebelum menghitung lebar.

Flexbox mengatur anak langsung menurut sumbu utama dari `flex-direction` dan sumbu silang. Pada arah `row` yang biasa, `justify-content` mengatur distribusi horizontal, sedangkan `align-items` mengatur hubungan pada sumbu silang. Mengganti `flex-direction` ke `column` memindahkan peran sumbu. Grid menetapkan jalur kolom dan baris. Pada kotak selebar 336 px dengan dua kolom setara dan gap 16 px, masing-masing kolom menerima 160 px. Kartu ketiga memasuki baris kedua. Bandingkan dengan flex ketika daftar membungkus. Pembagian ruang setiap baris flex dapat dihitung sendiri.

Tentukan kotak yang melebar saat kata panjang masuk. Ukur lebar container, anak, dan ukuran isi yang tergulung. `minmax(0, 1fr)` memberi track batas bawah nol sehingga layout dapat menyempit. Konten yang tetap panjang mungkin perlu dipatahkan. Elemen absolute dapat menutupi isi karena keluar dari alur normal; periksa posisi dengan teks lebih panjang sebelum memakainya untuk badge.

## Tutorial kecil — Ukur sebelum merapikan

Buat `rak-saya.html` dan `rak-saya.css` di `09-css/02-layout`. Buat `article` dengan `class="kartu"`. Pada CSS berikan `width: 180px`, `padding: 12px`, dan `border: 2px solid`. Margin berada di luar border, dan padding berada di antara border dengan konten. Dengan `box-sizing: content-box`, lebar area border adalah `180 + 24 + 4 = 208px` sebelum margin. Tambahkan `box-sizing: border-box`, ukur melalui DevTools Box Model, dan periksa hasil 180px.

## Tutorial kecil — Pisahkan tata letak satu sumbu dan dua sumbu

Tulis dua tautan dalam `nav`, lalu `display: flex; gap: 12px; flex-wrap: wrap`. Flexbox menata item pada sumbu utama dan dapat membungkus ke baris berikutnya. Tambahkan beberapa artikel di dalam `section` dengan `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px`. Grid membagi ruang ke kolom dan baris. Jejak perubahan ketika menambah kartu ketiga. Tambahkan `position: relative` pada kartu hanya jika ada anak `position: absolute` yang perlu ditambatkan ke kartu. Uji salinan dan perhatikan bahwa elemen absolute keluar dari alur biasa.

**Mandiri** · Buat menu tautan yang membungkus dan grid jadwal dua kolom. Uji dengan item ketiga, teks panjang, dan container yang dipersempit. Pada salinan, ubah `box-sizing` dan tunjukkan selisih ukuran. Selesai jika kamu dapat menjelaskan kapan flex, grid dan alur biasa mencukupi. Periksa [hasil pembanding](contoh.html) dan jalankan `node --test 09-css/02-layout/uji.test.mjs`.

**Langkah berikutnya** · [09.03 — Sesuaikan layout dengan ruang](../03-responsif/TEORI.md).

**Rujukan** · [R50](../../.internal/research/REFERENSI.md#r50).

[W3C · CSS Box Model](https://www.w3.org/TR/css-box-4/), [Flexbox](https://www.w3.org/TR/css-flexbox-1/), [Grid](https://www.w3.org/TR/css-grid-2/).
