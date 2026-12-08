# 09.04 — Buat fokus dan gerak yang dapat dikendalikan

**Prasyarat** · [09.03](../03-responsif/TEORI.md).

## Status yang bisa dilihat dan dipahami

Hover terjadi ketika penunjuk berada pada target. Fokus terjadi pada elemen yang siap menerima interaksi. `:focus-visible` memungkinkan gaya fokus yang ditunjukkan sesuai modalitas dan perilaku browser. Pada tautan, Enter mengikuti tujuan. Pada tombol asli, keyboard memberi perilaku aktivasi bawaan. Warna atau gerak hanya salah satu petunjuk. Tambahkan teks status dan indikator fokus yang kontras agar perubahan bisa dipahami lewat cara lain.

Transisi memiliki properti sasaran, durasi, dan fungsi timing. Pisahkan perubahan warna dari perubahan ukuran ketika animasi ukuran dapat mengganggu tata letak. Animasi memakai `@keyframes` untuk mendefinisikan keadaan pada waktu tertentu dan dapat berjalan tanpa hover. Uji preferensi `prefers-reduced-motion: reduce` pada komponen yang sama. Jika elemen animasi menyatakan status penting, catat perbedaan visual dan pastikan teks status tetap konsisten.

Pada salinan, siapkan tiga kondisi. Navigasi dengan Tab hingga aksi pertama terlihat fokus. Emulasikan pengurangan gerak dan periksa properti di panel Computed. Uji kontras pada kondisi default, hover dan fokus. Catat hubungan teks serta latar yang sedang diperiksa. Pilih indikator yang masih terlihat ketika tata letak dan latar berubah.

## Tutorial kecil — Uji dengan keyboard

Buat `aksi-saya.html` dan `aksi-saya.css` di `09-css/04-gerak-dan-fokus`. Pakai tautan ke jadwal serta tombol asli jika ingin mencoba aksi. Tambahkan gaya `:focus-visible` dengan garis, lalu jalankan dengan Tab. Mouse dapat memicu hover; Tab harus tetap membuat perubahan yang dapat dilihat. Informasi penting dan kemampuan navigasi tetap tersedia tanpa hover.

Tambahkan `transition: background-color 150ms ease` dan perubahan warna pada selector hover. Transisi menghubungkan keadaan awal dan keadaan tujuan sebuah properti. Tambahkan satu indikator dengan aturan `@keyframes` dari `opacity: .6` ke `opacity: 1` dan gunakan `animation` berdurasi pendek. Uji `@media (prefers-reduced-motion: reduce)` yang menghilangkan animasi dan transisi pada komponen itu. Prediksi apa yang berubah saat preferensi pengurangan gerak aktif. Di DevTools emulasikan preferensi dan periksa Computed.

**Debugging** · Pada salinan, hapus fokus visual dan gunakan Tab. Kembalikan fokus. Uji juga dua keluarga warna yang kurang kontras dengan alat Accessibility. Bedakan kasus konten masih ada dengan kasus konten sulit dibaca.

**Mandiri** · Buat status singkat yang tetap dapat dipahami ketika animasi dinonaktifkan. Uji fokus, kontras dan reduced motion. Selesai jika kamu dapat menunjukkan bukti tiga pemeriksaan. Buka [contoh](contoh.html) dan jalankan `node --test 09-css/04-gerak-dan-fokus/uji.test.mjs`.

**Langkah berikutnya** · [Mini Project — Halaman informasi yang responsif](../05-mini-project.md).

**Rujukan** · [R27](../../.internal/research/REFERENSI.md#r27), [R54](../../.internal/research/REFERENSI.md#r54).

[W3C · prefers-reduced-motion](https://www.w3.org/TR/mediaqueries-5/#prefers-reduced-motion).
