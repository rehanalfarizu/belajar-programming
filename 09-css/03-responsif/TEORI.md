# 09.03 — Sesuaikan layout dengan ruang

**Prasyarat** · [09.02](../02-layout/TEORI.md).

## Tutorial kecil — Mulai dari ukuran sempit

Buat `agenda-saya.html` dan `agenda-saya.css` di `09-css/03-responsif`. Gunakan meta viewport dari HTML. Dalam stylesheet atur `font-size` relatif dengan `rem`, `line-height: 1.6`, dan lebar teks paling banyak `65ch`. `rem` terkait ukuran huruf root, `ch` terkait ukuran karakter referensi font, dan angka tanpa satuan pada line-height memperhitungkan ukuran huruf elemen. Periksa zoom 200% dan konten teks panjang.

Pada wadah kartu, tetapkan satu kolom sebagai dasar. Tambahkan `@media (min-width: 44rem)` yang menetapkan dua kolom. Prediksi ukuran 320, 640 dan 900 piksel bila huruf root 16 piksel. Untuk contoh itu ambang 44 × 16 = 704 piksel. Periksa dengan mode responsif. Tambahkan `img { max-width: 100%; height: auto; }` jika kartu memuat gambar. Buktikan satu sumber overflow dengan memasang panjang lebih dari lebar dan pulihkan. Untuk kata atau URL yang panjang, uji `overflow-wrap: anywhere`.

**Mandiri** · Buat tiga kartu agenda dengan judul, waktu, dan satu URL panjang. Uji tiga ukuran serta zoom 200%. Selesai jika judul, baris teks dan tautan masih terbaca dan tidak ada gulir horizontal yang tidak disengaja. Jelaskan mengapa breakpoint dipilih berdasarkan konten. Periksa [contoh](contoh.html) dengan `node --test 09-css/03-responsif/uji.test.mjs` dan cek ulang melalui browser.

**Langkah berikutnya** · [09.04 — Buat fokus dan gerak yang dapat dikendalikan](../04-gerak-dan-fokus/TEORI.md).

**Rujukan** · [R50](../../.internal/research/REFERENSI.md#r50), [R27](../../.internal/research/REFERENSI.md#r27).
