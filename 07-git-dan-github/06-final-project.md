# Final Project — Rilis panduan relawan

Dua relawan memperbarui panduan acara melalui satu remote. Buat pusat bare dan dua clone di folder lab sementara. Mulai dari panduan singkat milikmu dan satu issue lokal yang dapat diuji.

## Kontrak

- Satu perubahan dibuat dalam branch dengan commit yang menjelaskan maksud. Draf PR menyebut issue, ringkasan, dan cara membuktikan hasil.
- Simulasikan satu permintaan perubahan dari reviewer dan tunjukkan revisi yang menanggapinya.
- Reproduksi konflik dua perubahan pada baris yang sama. Simpan status lama, alasan hasil yang dipilih, isi akhir, dan bukti merge.
- Tandai commit hasil dengan tag anotasi `v1.0.0`, tulis catatan rilis, dan buktikan clone lain memperoleh versi itu.
- Buat commit tambahan yang keliru, lalu tunjukkan satu pemulihan dengan riwayat tetap dapat ditelusuri.

## Tahapan dan hasil yang diperiksa

**Prasyarat** · [Snapshot](01-snapshot/TEORI.md), [konflik](02-branch-dan-konflik/TEORI.md), [remote dan tag](03-remote-dan-rilis/TEORI.md), dan [review](04-review/TEORI.md). Gunakan Git di dua clone sementara serta data relawan fiktif. Kualitas pekerjaan diukur dari catatan yang dapat diulang, isi rilis yang dapat dibaca oleh clone kedua, dan bukti bahwa perubahan lokal terpisah dari rilis.

| Tahap | Data atau tindakan | Hasil yang diperiksa |
| --- | --- | --- |
| Baseline | `Waktu: 09.00`, ruang A | Dua clone dapat membaca snapshot yang sama |
| Review | Tambah satu langkah pemeriksaan di branch | Draf PR menunjukkan base, diff, tes dan hasil yang diharapkan |
| Konflik | Kedua cabang mengubah ruang A menjadi B dan C | Status konflik, hasil disepakati, penanda selesai, dan dua induk |
| Rilis | Tag anotasi `v1.0.0` pada merge yang diterima | Clone kedua membaca isi rilis lewat tag |
| Pemulihan | Commit berikutnya memasang jam yang salah | Revert menghasilkan commit baru dan konten kembali ke hasil yang diterima |
| Variasi | Dua cabang mengubah dua berkas yang berbeda | Bandingkan hasil dengan konflik pada satu baris dan jelaskan perbedaannya |

Simpan perintah dan keluaran di `CARA-UJI.md` di luar dua clone percobaan. Catat lokasi folder kerja pada tiap langkah. Simpan ID commit yang dirujuk tanpa mempublikasikan data latihan.

## Evaluasi

Simpan `status`, diff terhadap base, diagram commit, dan daftar tag pada catatan. Jelaskan posisi `HEAD`, staging, dan working tree dari minimal dua titik. Terapkan juga kasus perubahan yang tidak konflik, pemeriksaan perubahan yang belum siap commit, serta satu situasi fetch yang belum membuat branch aktif maju.

Nilai kesiapan dari jejak dapat diulang, perbedaan lokal dan remote dapat ditunjukkan, konflik teratasi dengan alasan, review tertulis, dan tag menunjuk snapshot yang disepakati. Simpan tingkat bantuan di [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Modul 08 — HTML semantik](../08-html/00-panduan.md).
