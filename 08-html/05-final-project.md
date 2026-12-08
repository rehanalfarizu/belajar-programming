# Final Project — Panduan bengkel komunitas

Buat folder `bengkel-saya` dengan `index.html`, `jadwal.html`, `pendaftaran.html`, dan `CARA-UJI.md`. Pengunjung perlu menemukan informasi bengkel, membaca jadwal, dan menyiapkan pilihan pendaftaran fiktif.

## Kontrak

- Seluruh halaman memiliki metadata dasar, judul yang membedakan halaman, bahasa Indonesia, heading logis, serta tautan lintas-depan yang dapat dipahami.
- Jadwal menggunakan tabel data dengan caption dan header. Sertakan satu gambar informatif lokal dan satu gambar dekoratif dengan alternatif yang sesuai.
- Formulir berisi pilihan kelas dan jumlah kursi 1–4. Gunakan data sintetis dan tautan dari halaman depan. Hasil GET untuk pilihan sah memuat kedua kunci. Masukan kosong, 0, dan 5 ditolak. Label, kelompok, dan tombol dapat dibaca serta dicapai lewat keyboard.
- Setelah mengubah satu tautan atau label menjadi salah pada salinan, tunjukkan gejala dan perbaikan. Periksa tampilan pada layar sempit, keyboard, judul tab, dan urutan heading.

## Bukti penerimaan

| Masukan dan tindakan | Hasil yang dapat diamati |
| --- | --- |
| Buka halaman depan, navigasi dengan keyboard ke Jadwal | Judul tab berbeda dan fokus pada tautan terlihat |
| Baca tabel Jadwal | Caption menjelaskan data, kepala kolom dan baris sesuai isinya, dan gambar lokal berhasil dimuat |
| Submit form tanpa kelas, atau jumlah 0 atau 5 | Validasi browser menahan pengiriman |
| Pilih satu kelas dan 1 kursi, lalu ulangi dengan 4 | Query GET mencantumkan kunci kelas dan jumlah dengan nilai yang dipilih |
| Buat label salah di salinan | Klik label kehilangan kaitannya. Setelah dipulihkan, kontrol menerima fokus dan namanya sesuai |
| Buka halaman pada viewport sempit | Heading, navigasi, dan form tetap terbaca. Jika tabel lebar, jelaskan cara menelusuri sel |

Sebagai variasi mandiri, buat skenario pameran dengan hasil pencarian hari dan jumlah pengunjung 1–8. Ulangi satu kasus normal dan salah satu batas. Catat perubahan kontrak, elemen yang tetap berguna, dan pengujian baru. Gunakan HTML lokal dan data fiktif. Uji pengiriman sebagai navigasi, sehingga pekerjaan dapat dijalankan tanpa server.

Mulai dari kerangka dan navigasi, lalu tambahkan konten dan formulir, lalu lakukan pengujian. Rubrik selesai jika struktur dan lintas halaman dapat diulang dari catatan, formulir memenuhi kontrak, hasil uji tepi serta debugging tercatat, dan kamu dapat menjelaskan alasan pemilihan elemen. Catat bantuan yang dipakai di [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Modul 09 — CSS dan layout responsif](../09-css/00-panduan.md).
