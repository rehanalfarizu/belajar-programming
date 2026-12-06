# Final Project — Ringkasan persediaan Rust

Bangun bersama CLI dan layanan dari pustaka bersama. Mulai dari `parse` → `summarize` → `format`, lanjutkan ke `POST /summary` yang terbatas pada fixture lokal. Tambahkan timeout pada salah satu operasi asinkron dan penghentian yang dapat diuji. Jelaskan keputusan borrowed versus owned di batas, serta kapan menyimpan data ke database bertransaksi.

Milestone 1 menjalankan parser, diagnostic ownership dan CLI. Milestone 2 mencapai kontrak HTTP dan denial pada body berlebih. Milestone 3 mengukur performa dua ukuran input, memastikan hasil tetap sama, dan mencoba desain adapter persisten dengan rollback bila DB latihan tersedia.

Evaluasi tiap dimensi dengan 0–2 poin untuk pemodelan, ownership, kontrak, pengujian, dan operabilitas. Target 8/10 dengan pengujian dan kontrak minimal satu poin. Jalankan Cargo check, test, fmt dan Clippy, sertakan hasil dan batas lingkungan di [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Ringkas hasil di jurnal](../30-progres-belajar/README.md#putuskan-kegiatan-berikutnya).
