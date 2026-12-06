# Final Project — Desain ruang layanan kampus

Rancang sistem yang menerima pemesanan dan memberi ringkasan kondisi ruang. Gunakan fixture, satu proses dan satu penyimpanan awal. Buktikan bagian inti melalui sebuah irisan kode, pengujian, dan catatan desain. Letakkan karya dalam folder `18-software-architecture/layanan-saya`.

- Susun data ownership, batas fitur dan use case. Pilih satu arah dependensi dan buktikan dengan adapter lokal serta tes. Jelaskan cara kontrak dapat berubah tanpa menyalin kebijakan.
- Rancang dua alur, yaitu transaksi reservasi yang menjaga batas dan pembaca ringkasan yang boleh tertunda. Uji retry, snapshot terlambat, sumber absen, dan data yang tidak konsisten.
- Bandingkan dua gaya struktur internal dan satu opsi distribusi. Definisikan kebutuhan, SLA/SLO yang relevan, baseline, dan kondisi yang akan memicu pemisahan.
- Dokumentasikan deployment awal, ketahanan terhadap satu kegagalan, observability, migrasi data, biaya operasi, dan rollback. Bedakan hasil nyata dengan estimasi.

Mulai dari kebutuhan serta diagram, lanjutkan pada satu use case dan kontrak, kemudian simulasi kegagalan dan review keputusan. Rubrik menilai invariant, kontrak, arah dependensi, bukti kegagalan, kualitas trade-off dan dokumentasi yang dapat ditinjau. Simpan bantuan di [jurnal](../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [Modul 19 — Keamanan defensif](../19-cybersecurity/00-panduan.md).
