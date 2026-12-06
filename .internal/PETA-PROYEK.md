# Laboratorium engineering

A–F menyediakan instruksi proyek. Panduan mencatat starter, tes, dan perangkat yang dibutuhkan. Proyek D masih berstatus draf verifikasi deployment.

| Proyek | Prasyarat | Milestone dan hasil yang diperiksa |
| --- | --- | --- |
| [A · CLI efisien](../06-struktur-data-dan-big-o/proyek-cli-persediaan/README.md) | 06.01–05.01, JSON, input CLI, tes regresi | Baca inventaris lokal fiktif, periksa format, cari kode, dan laporkan error yang bisa ditindaklanjuti. Mulai dari linear. Tambahkan struktur berdasarkan volume dan pengulangan pencarian. Bandingkan operasi, waktu, dan memori. Uji data kosong, kode absen, input rusak, dan duplikasi. |
| [B · Full-stack terstruktur](../15-fullstack-engineering/04-final-project.md) | React, HTTP/Express, PostgreSQL, kontrol akses | Kelola barang dan transaksi dengan UI, API, dan database. Tetapkan batas antarmodul, validasi input, uji akses berdasarkan peran, dokumentasikan OpenAPI, dan tunjukkan alur pengguna melalui browser. Sertakan ADR untuk pilihan yang berbiaya operasional. |
| [C · Pertumbuhan PostgreSQL](../14-database-engineering/07-final-project.md) | SQL, kardinalitas, migrasi, transaksi | Desain ERD pelanggan dan transaksi, buat migrasi dan data sintetis bertahap. Catat ukuran tabel dan indeks. Ukur query sebelum/sesudah indeks dengan EXPLAIN dan EXPLAIN ANALYZE. Bandingkan paginasi, masukkan kebijakan retensi dan arsip. Jalankan backup dan restore ke basis data terpisah, periksa data dan constraints, lalu dokumentasikan proyeksi kapasitas. |
| [D · Infrastruktur dan deployment](../22-devops-dan-cloud/07-final-project.md) | Linux, jaringan, HTTP, TLS, Docker | Jalankan server di lingkungan lokal dan tambahkan health check serta graceful shutdown. Letakkan reverse proxy dan TLS lokal di depannya. Uji timeout, log, restart, dan rollback ke build sebelumnya. Gunakan konfigurasi dengan hak akses minimum. |
| [E · Performa dan skalabilitas](../20-performance-dan-scalability/05-final-project.md) | B, C, dasar observabilitas dan benchmark | Tetapkan baseline, distribusi trafik yang realistis, dan batas beban di mesin lokal. Ukur p50/p95, throughput, CPU, RAM, beban query, dan error rate. Profilkan satu bottleneck, ubah satu faktor, ulangi pengukuran dan uji regresi. Jelaskan kapan kapasitas tambahan dibutuhkan. |
| [F · Refactoring](../16-software-engineering/proyek-refactoring/README.md) | 05.01 | Refactor aplikasi yang sudah bekerja. Jelaskan batas modul, hapus duplikasi, dan pertahankan kontrak dengan tes. |

Bukti akhir tiap proyek meliputi demonstrasi, tes, keterbatasan pengukuran, dan penjelasan keputusan dari pelajar.
