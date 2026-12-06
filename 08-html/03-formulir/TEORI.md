# 08.03 — Hubungkan label dan masukan pengguna

**Prasyarat** · [08.02](../02-navigasi-dan-data/TEORI.md). Gunakan data fiktif.

## Tutorial kecil — Akses satu kontrol dari label

Buat `kunjung-saya.html` di `08-html/03-formulir`. Dalam `main`, buat `form method="get" action="kunjung-saya.html"`. Bentuk GET mewakili nilai sebagai query pada alamat. Ketik `<label for="kursi">Jumlah kursi</label>` dan `<input id="kursi" name="kursi" type="number" min="1" max="4" required>`. Id menghubungkan kontrol dan label; name menjadi kunci data. Tambah tombol dengan `type="submit"`. Simpan dan buka di browser. Klik label dan lihat fokus berpindah ke kontrol.

## Tutorial kecil — Periksa bentuk sebelum dikirim

Tambahkan `select` bernama `ruang` dengan label dan dua pilihan yang memiliki nilai `a` dan `b`. Pakai pilihan awal kosong dan `required` agar pengguna memilih. Bungkus kelompok kontrol di `fieldset` dan beri `legend`. Uji Tab dan Shift+Tab, coba kosong, 0, 5, dan 2. Untuk ruang `a` dan kursi 2, alamat hasil mengandung `ruang=a` serta `kursi=2`. Pemeriksaan browser membantu sebelum pengiriman. Validasi sisi server akan dipelajari ketika data benar-benar disimpan.

## Debugging dan praktikum

Ubah `for` supaya berbeda dari `id` pada salinan, lalu uji klik label dan nama yang muncul di Accessibility Tree. Perbaiki, uji lagi, dan catat buktinya. Cek juga input tanpa `name` setelah submit pada salinan. `id` saja tidak menyertakan nilai ke query.

**Mandiri** · Buat formulir pencarian agenda dengan pilihan hari dan angka peserta 1–10. Tulis input, aturan, kasus kosong dan batas, serta hasil ketika memilih hari Senin dan angka 1. Pastikan setiap kontrol punya nama yang jelas dan bisa dioperasikan dengan keyboard. Selesai jika bukti membedakan elemen berlabel, nilai dalam query, dan validasi. Untuk [pembanding](contoh.html), gunakan `node --test 08-html/03-formulir/uji.test.mjs`.

**Langkah berikutnya** · [Mini Project — Jadwal kegiatan](../04-mini-project.md).

**Rujukan** · [R26](../../.internal/research/REFERENSI.md#r26), [R27](../../.internal/research/REFERENSI.md#r27).
