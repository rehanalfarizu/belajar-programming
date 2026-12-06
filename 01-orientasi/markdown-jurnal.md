# 03 — Tulis catatan praktik dalam Markdown

**Prasyarat** · [Program pertama](02-program-pertama.md). Gunakan ini saat akan menulis hasil di [jurnal](../30-progres-belajar/JURNAL.md) atau dokumentasi proyek.

Markdown adalah markup berbasis teks. Parser merender tanda yang dikenal sebagai heading, paragraf, daftar, tautan, atau blok kode. Perintah yang ditulis di blok kode ditampilkan sebagai teks. Penampil Markdown tidak menjalankan perintah itu. Gunakan markup biasa agar catatan bisa dibaca dari sumber maupun preview. Tabel di GitHub dan sejumlah editor adalah ekstensi yang umum. Pilih daftar untuk hasil yang perlu tetap terbaca pada renderer CommonMark standar.

| Tanda | Makna |
| --- | --- |
| `#` lalu spasi | Heading, ukuran tingkat ditentukan oleh jumlah tanda pagar |
| Baris kosong | Memisahkan paragraf dan membantu memisahkan blok |
| `-` lalu spasi | Anggota daftar |
| Backtick tunggal | Kode pendek dalam kalimat |
| Tiga backtick | Awal atau akhir blok kode |
| Kurung siku diikuti kurung biasa | Label tautan diikuti tujuannya |

Buat `catatan-program-saya.md` di `01-orientasi`. Kamu ingin orang lain bisa menemukan program yang kamu jalankan. Pada baris pertama ketik `# Percobaan pertama`, sisakan satu baris kosong, lalu tulis `- Prediksi: satu baris sapaan`. Simpan dan buka **Open Preview** dari tab VS Code. Prediksi perubahan jika spasi setelah tanda pagar dihapus, lalu coba dan pulihkan. Tambahkan satu bukti, satu perintah pendek yang kamu pakai, dan tautan `[Program saya](program-pertama-saya.js)`. Isi dalam kurung biasa adalah alamat dari folder catatan ini. Tambahkan blok kode yang menampilkan dua baris output contoh. Beri nama bahasa seperti `text` untuk output. Bandingkan sumber dan preview.

**Pengujian** · Heading muncul di Outline, kedua anggota daftar tampak terpisah, backtick tidak terlihat pada hasil render, dan tautan membuka berkas yang dimaksud. Periksa juga isi sumber, karena preview dapat menyembunyikan perbedaan indentasi.

**Debugging** · Jika bagian akhir halaman tampak seperti kode, cari penutup fence yang hilang. Jika tautan tidak bekerja, cek lokasi file tujuan relatif terhadap catatan. Untuk jurnal publik, gunakan teks dan path yang bisa dibagikan. Jangan masukkan rahasia atau informasi pengguna nyata.

**Bukti penguasaan** · Perlihatkan satu catatan dengan prediksi, perintah dan hasil yang dibedakan jelas. Jelaskan kapan satu paragraf cukup dan kapan daftar memudahkan pembacaan.

**Praktik mandiri** · Tambahkan catatan tentang percobaan label rak dengan judul baru dan tautan relatif ke programnya. Periksa dari preview bahwa tautan membuka berkas yang kamu maksud. Jelaskan apa yang terjadi jika tautan tetap sama setelah berkas dipindahkan.

**Langkah berikutnya** · [04 — Mini Project](04-mini-project.md).

[R53](../.internal/research/REFERENSI.md#r53).
