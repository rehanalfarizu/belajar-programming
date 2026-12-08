# 08.03 — Hubungkan label dan masukan pengguna

**Prasyarat** · [08.02](../02-navigasi-dan-data/TEORI.md). Gunakan data fiktif.

## Peran label, nilai, dan pengiriman

Formulir mengumpulkan nilai dari kontrol, memeriksa kendala yang dinyatakan HTML, dan mengirim pasangan nama dan nilai sesuai metode serta tujuan. `label for="kursi"` menunjuk `id="kursi"`. Ketika pembaca layar membacakan kontrol atau pengguna mengeklik label, hubungan itu menentukan nama serta sasaran. `name="kursi"` adalah nama kunci yang ikut dikirim. `value` adalah nilai dari pilihan atau masukan. Pada `<option value="a">Ruang A</option>`, pengguna melihat “Ruang A”, dan pengiriman menggunakan `a`. `fieldset` dengan `legend` memberi konteks pada kelompok kontrol.

Tipe membantu browser memahami bentuk masukan. `type="number"` menyatakan angka. `min`, `max`, dan `step` membantu mendefinisikan rentang dan interval. Atribut boolean `required` berarti pemeriksaan diaktifkan dengan keberadaan atribut. Teks `required="false"` tetap mengaktifkannya. `placeholder` dapat memberi contoh format, tetapi label yang tetap terlihat membantu pengguna setelah mulai mengetik. `type="submit"` pada tombol meminta pengiriman; `type="button"` bisa diberi perilaku dengan JavaScript saat dibutuhkan.

| Data pada form latihan | Keputusan yang diharapkan |
| --- | --- |
| Ruang belum dipilih dan kursi kosong | Browser menahan pengiriman karena ada masukan wajib. |
| Ruang a, kursi 0 | Browser menahan karena batas bawah. |
| Ruang a, kursi 5 | Browser menahan karena batas atas. |
| Ruang a, kursi 1 atau 4 | Browser menyiapkan query dengan dua nama dan nilainya. |
| Salinan input kehilangan `name`; ruang a, kursi 2 | Kontrol masih bisa fokus, tetapi pasangan `kursi=2` tidak ikut dikirim. |

Metode GET cocok untuk pencarian tanpa perubahan data. Nilainya tampil pada URL dan dapat ikut tersimpan dalam riwayat. Gunakan data fiktif. POST biasanya membawa isinya dalam badan permintaan untuk tindakan seperti menyimpan pemesanan, setelah tersedia server yang menanganinya. Browser dapat mencegah beberapa kesalahan yang terlihat, dan server harus mengulangi validasi untuk menegakkan aturan. Jejaki pemisahan itu saat belajar [HTTP dan backend](../../13-backend-engineering/00-panduan.md).

## Tutorial kecil — Akses satu kontrol dari label

Buat `kunjung-saya.html` di `08-html/03-formulir`. Dalam `main`, buat `form method="get" action="kunjung-saya.html"`. Bentuk GET mewakili nilai sebagai query pada alamat. Ketik `<label for="kursi">Jumlah kursi</label>` dan `<input id="kursi" name="kursi" type="number" min="1" max="4" required>`. Id menghubungkan kontrol dan label; name menjadi kunci data. Tambah tombol dengan `type="submit"`. Simpan dan buka di browser. Klik label dan lihat fokus berpindah ke kontrol.

## Tutorial kecil — Periksa bentuk sebelum dikirim

Tambahkan `select` bernama `ruang` dengan label dan dua pilihan yang memiliki nilai `a` dan `b`. Pakai pilihan awal kosong dan `required` agar pengguna memilih. Bungkus kelompok kontrol di `fieldset` dan beri `legend`. Uji Tab dan Shift+Tab, coba kosong, 0, 5, dan 2. Untuk ruang `a` dan kursi 2, alamat hasil mengandung `ruang=a` serta `kursi=2`. Pemeriksaan browser membantu sebelum pengiriman. Validasi sisi server akan dipelajari ketika data benar-benar disimpan.

## Debugging dan praktikum

Ubah `for` supaya berbeda dari `id` pada salinan, lalu uji klik label dan nama yang muncul di Accessibility Tree. Perbaiki, uji lagi, dan catat buktinya. Cek juga input tanpa `name` setelah submit pada salinan. `id` saja tidak menyertakan nilai ke query.

**Mandiri** · Buat formulir pencarian agenda dengan pilihan hari dan angka peserta 1–10. Tulis input, aturan, kasus kosong dan batas, serta hasil ketika memilih hari Senin dan angka 1. Pastikan setiap kontrol punya nama yang jelas dan bisa dioperasikan dengan keyboard. Selesai jika bukti membedakan elemen berlabel, nilai dalam query, dan validasi. Untuk [pembanding](contoh.html), gunakan `node --test 08-html/03-formulir/uji.test.mjs`.

**Langkah berikutnya** · [Mini Project — Jadwal kegiatan](../04-mini-project.md).

**Rujukan** · [R26](../../.internal/research/REFERENSI.md#r26), [R27](../../.internal/research/REFERENSI.md#r27).

[HTML Standard · Forms](https://html.spec.whatwg.org/multipage/forms.html).
