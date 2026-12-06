# 09.04 — Buat fokus dan gerak yang dapat dikendalikan

**Prasyarat** · [09.03](../03-responsif/TEORI.md).

## Tutorial kecil — Uji dengan keyboard

Buat `aksi-saya.html` dan `aksi-saya.css` di `09-css/04-gerak-dan-fokus`. Pakai tautan ke jadwal serta tombol asli jika ingin mencoba aksi. Tambahkan gaya `:focus-visible` dengan garis, lalu jalankan dengan Tab. Mouse dapat memicu hover; Tab harus tetap membuat perubahan yang dapat dilihat. Informasi penting dan kemampuan navigasi tetap tersedia tanpa hover.

Tambahkan `transition: background-color 150ms ease` dan perubahan warna pada selector hover. Transisi menghubungkan keadaan awal dan keadaan tujuan sebuah properti. Tambahkan satu indikator dengan aturan `@keyframes` dari `opacity: .6` ke `opacity: 1` dan gunakan `animation` berdurasi pendek. Uji `@media (prefers-reduced-motion: reduce)` yang menghilangkan animasi dan transisi pada komponen itu. Prediksi apa yang berubah saat preferensi pengurangan gerak aktif. Di DevTools emulasikan preferensi dan periksa Computed.

**Debugging** · Pada salinan, hapus fokus visual dan gunakan Tab. Kembalikan fokus. Uji juga dua keluarga warna yang kurang kontras dengan alat Accessibility. Bedakan kasus konten masih ada dengan kasus konten sulit dibaca.

**Mandiri** · Buat status singkat yang tetap dapat dipahami ketika animasi dinonaktifkan. Uji fokus, kontras dan reduced motion. Selesai jika kamu dapat menunjukkan bukti tiga pemeriksaan. Buka [contoh](contoh.html) dan jalankan `node --test 09-css/04-gerak-dan-fokus/uji.test.mjs`.

**Langkah berikutnya** · [Mini Project — Halaman informasi yang responsif](../05-mini-project.md).

**Rujukan** · [R27](../../.internal/research/REFERENSI.md#r27), [R54](../../.internal/research/REFERENSI.md#r54).
