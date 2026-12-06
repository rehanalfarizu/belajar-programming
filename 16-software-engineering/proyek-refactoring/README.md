# Proyek F — Refactoring laporan stok

**Prasyarat** · [05.01 — Batas modul](../../05-javascript-lanjutan/01-batas-modul/TEORI.md).

Toko kecil menampilkan dua kelompok rak. Program [laporan.mjs](laporan.mjs) sudah berjalan dan sengaja menyatukan data, aturan pemeriksaan stok, pembuatan teks, dan pencetakan. Kedua kelompok menduplikasi aturan. Sebagian nama menyembunyikan makna. Kamu menerima satu perubahan yang akan datang. Pada tahap berikut, tim ingin mencetak laporan dari antarmuka lain.

## Pengerjaan

1. Buat baseline. Jalankan program dan [tes regresi](laporan.test.mjs). Catat teks, urutan, dan perilaku stok tepat di batas. Tes ini sudah lulus pada kode awal.
2. Tandai duplikasi, tanggung jawab yang tercampur, dan nama yang tidak menunjukkan isi. Pilih satu perubahan pertama yang aman dan jalankan tes kembali.
3. Satukan aturan stok. Sederhanakan iterasi dan beri nama data sesuai maknanya. Pisahkan pemformatan hanya jika membantu pemanggil kedua atau memudahkan pengujian. Uji perilaku yang sama melalui entry point asli.
4. Tambahkan tes untuk masukan relevan, misalnya kategori kosong atau stok nol pada batas nol. Jika perlu, ekspor bagian yang menerima data agar kasus bisa diuji langsung.
5. Tulis keputusan singkat dengan [checklist desain](../../.internal/templates/KEPUTUSAN-DESAIN.md). Jelaskan perubahan, biaya file dan kontrak baru, satu abstraksi yang belum diperlukan, dan bukti regresi setelah refactoring.

```sh
node 16-software-engineering/proyek-refactoring/laporan.mjs
node --test 16-software-engineering/proyek-refactoring/laporan.test.mjs
```

**Demonstrasi** · Tunjukkan laporan yang identik, tes tambahan, dan arah dependensi yang kamu pilih. Jelaskan bagaimana perubahan aturan stok dapat dilakukan secara konsisten.

Gunakan [jurnal](../../30-progres-belajar/JURNAL.md) untuk menyimpan hasil. Lanjutkan ke [03.12 — Tata bahasa dan makna ekspresi](../../03-javascript-dasar/12-tata-bahasa/TEORI.md) setelah menulis bukti refactoring.
