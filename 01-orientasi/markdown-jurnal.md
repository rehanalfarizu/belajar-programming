# 03 — Tulis catatan praktik dalam Markdown

**Prasyarat** · [Program pertama](02-program-pertama.md). Gunakan ini saat akan menulis hasil di [jurnal](../30-progres-belajar/JURNAL.md) atau dokumentasi proyek.

Markdown adalah markup berbasis teks. Parser merender tanda yang dikenal sebagai heading, paragraf, daftar, tautan, atau blok kode. Perintah yang ditulis di blok kode ditampilkan sebagai teks. Penampil Markdown tidak menjalankan perintah itu. Gunakan markup biasa agar catatan bisa dibaca dari sumber maupun preview. Tabel di GitHub dan sejumlah editor adalah ekstensi yang umum. Pilih daftar untuk hasil yang perlu tetap terbaca pada renderer CommonMark standar.

Catatan praktik perlu menjawab tiga pertanyaan pembaca. Apa yang kamu prediksi, apa yang kamu jalankan, dan apa yang benar-benar terjadi? Heading membantu menemukan topik. Daftar memisahkan bukti. Tautan membantu menemukan berkas yang menghasilkan bukti. Saat kamu membuka preview, parser membaca berkas sebagai struktur dokumen, lalu penampil menyajikan strukturnya. Saat kamu mengetik perintah di terminal, shell yang menjalankannya. Kedua tindakan itu punya tujuan berbeda. [CommonMark 0.31.2](https://spec.commonmark.org/0.31.2/).

## 1. Buat heading dan daftar pendek

| Tanda | Makna |
| --- | --- |
| `#` lalu spasi | Heading, ukuran tingkat ditentukan oleh jumlah tanda pagar |
| Baris kosong | Memisahkan paragraf dan membantu memisahkan blok |
| `-` lalu spasi | Anggota daftar |
| Backtick tunggal | Kode pendek dalam kalimat |
| Tiga backtick | Awal atau akhir blok kode |
| Kurung siku diikuti kurung biasa | Label tautan diikuti tujuannya |

Buat `catatan-program-saya.md` di `01-orientasi`. Jika sudah ada, gunakan berkas percobaan baru. Ketik `# Percobaan pertama`, sisakan satu baris kosong, lalu tulis `- Prediksi saya adalah satu baris sapaan`. Tambahkan satu anggota daftar untuk hasil yang benar-benar terjadi. Simpan dan jalankan **Open Preview** dari tab VS Code. Prediksi perubahan jika spasi setelah tanda pagar dihapus, lalu coba dan pulihkan.

## 2. Tambahkan tautan yang dapat ditemukan pembaca

Tulis `[Contoh sapaan](02-contoh-sapaan.js)` pada catatanmu. Teks dalam kurung siku menjadi label yang terlihat. Bagian dalam kurung biasa adalah tujuan yang dicari mulai dari folder catatan. Buka tautan pada preview dan periksa bahwa tab yang muncul bernama `02-contoh-sapaan.js`. Jika catatan berada di dalam subfolder, telusuri kembali alamat dari lokasi catatan itu.

## 3. Bedakan perintah dan keluaran

Letakkan perintah di baris sendiri di antara pembatas blok kode. Gunakan penanda `sh` pada pembatas pembuka untuk mengenali kode terminal. Tulis hasil pada blok lain dengan penanda `text`. Pada kedua blok, ketik pembatas penutup di baris terpisah. Simpan dan lihat apakah heading setelah blok masih ditampilkan sebagai heading. [Aturan blok kode CommonMark](https://spec.commonmark.org/0.31.2/#fenced-code-blocks).

Untuk melihat pembatas yang perlu diketik, berikut contoh sumber Markdown utuh. Ketik pada berkas percobaan, simpan dan buka preview. Empat backtick yang membatasi contoh di halaman ini hanya membuat contoh dapat ditampilkan. Pada catatanmu, ketik isi di dalam contoh, termasuk pembatas tiga backtick untuk dua blok.

````md
# Catatan sapaan

- Prediksi saya adalah satu baris sapaan.
- Saya membandingkan hasil dengan prediksi setelah menjalankan.

[Contoh sapaan](02-contoh-sapaan.js)

```sh
node 01-orientasi/02-contoh-sapaan.js
```

```text
Halo, pembaca!
```
````

Contoh menunjukkan penulisan heading, baris kosong, dua butir daftar, tautan, blok perintah dan blok hasil. `md`, `sh` serta `text` sesudah pembatas memberi petunjuk jenis teks kepada penampil. Mereka tidak menjalankan Node. Setelah bisa membaca contohnya, tulis hasil percobaanmu sendiri pada tugas berikutnya.

**Pengujian** · Heading muncul di Outline, kedua anggota daftar tampak terpisah, backtick tidak terlihat pada hasil render, dan tautan membuka berkas yang dimaksud. Periksa juga isi sumber, karena preview dapat menyembunyikan perbedaan indentasi.

**Debugging** · Jika bagian akhir halaman tampak seperti kode, cari penutup fence yang hilang. Jika tautan tidak bekerja, cek lokasi file tujuan relatif terhadap catatan. Untuk jurnal publik, gunakan teks dan path yang bisa dibagikan. Jangan masukkan rahasia atau informasi pengguna nyata.

**Bukti penguasaan** · Perlihatkan satu catatan dengan prediksi, perintah dan hasil yang dibedakan jelas. Jelaskan kapan satu paragraf cukup dan kapan daftar memudahkan pembacaan.

**Praktik mandiri** · Tambahkan catatan tentang percobaan label rak dengan judul baru dan tautan relatif ke programnya. Periksa dari preview bahwa tautan membuka berkas yang kamu maksud. Jelaskan apa yang terjadi jika tautan tetap sama setelah berkas dipindahkan.

**Langkah berikutnya** · [04 — Mini Project](04-mini-project.md).

[R53](../.internal/research/REFERENSI.md#r53).
