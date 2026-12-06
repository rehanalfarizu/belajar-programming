# 23.05 — Future, layanan HTTP dan serialisasi

**Prasyarat** · [23.04](../04-trait-dan-koleksi/TEORI.md), [HTTP](../../13-backend-engineering/00-panduan.md) dan [basis data](../../14-database-engineering/00-panduan.md).

`async fn` menghasilkan future. Runtime memanggil poll; `await` dapat menunda kelanjutan ketika I/O belum selesai. Operasi CPU berat tetap dapat menghambat worker. Tokio menyediakan runtime, task, channel, timeout, dan shutdown. Pada Axum, router mencocokkan metode dan path. Extractor `Json<T>` memeriksa bentuk Serde. Respons error publik dapat dibuat ringkas, sementara tracing mencatat peristiwa yang aman.

## Bangun health endpoint

Di salinan crate servis, mulai dari `Router::new().route("/health", get(|| async { "ready" }))`. Prediksi metode GET dan POST. Baca handler [summary](../servis/src/lib.rs) dan telusuri batas body, parser, serta respons. Serialisasi `Totals` memakai derive `Serialize`. `deny_unknown_fields` sengaja menolak field tak dikenal. Tracing hanya mencatat alamat layanan lokal pada contoh.

## Praktik terbimbing

Jalankan `cargo run --manifest-path 23-rust-engineering/servis/Cargo.toml`, lalu `curl -fsS http://127.0.0.1:32123/health` di terminal lain. Kirim fixture dengan `curl -i -H 'Content-Type: application/json' --data '{"csv":"A,3"}' http://127.0.0.1:32123/summary`. Periksa sukses, baris error dan bentuk JSON keliru. Hentikan proses dengan Ctrl+C. Untuk penantian dependency buat percobaan `tokio::time::timeout` terhadap `tokio::time::sleep` di test, dan bandingkan saat deadline habis.

## Latihan mandiri dan debugging

Pisahkan repository dari handler untuk penyimpanan ringkasan. [Adapter SQLx](../servis/src/postgres.rs) memakai `INSERT ... VALUES ($1, $2)`, `.bind` dan transaksi. [Tes rollback](../servis/tests/postgres.rs) menulis dua baris, satu gagal, dan menguji bahwa keduanya dibatalkan. Atur `AKADEMI_RUST_TEST_URL` ke PostgreSQL kosong di loopback, memakai `sslmode=disable` hanya untuk fixture terisolasi ini, lalu jalankan `cargo test --manifest-path 23-rust-engineering/servis/Cargo.toml --features postgres --test postgres -- --ignored`. Fixture HTTP inti merangkum tanpa penyimpanan. Periksa juga kapan gRPC/Tonic lebih sesuai dan kapan trace serta ID request lebih berguna daripada mencatat payload.

## Bukti penguasaan

Jalankan `cargo test --manifest-path 23-rust-engineering/servis/Cargo.toml`. Periksa kode publik, validasi body, timeout yang ditambahkan, dan penghentian. Jika database tersedia, rekam login, transaksi, rollback serta status SQLx secara terpisah. Rujukan [Tokio](../../.internal/research/REFERENSI.md#r61), [Axum](../../.internal/research/REFERENSI.md#r62), [SQLx](../../.internal/research/REFERENSI.md#r63) dan [Serde](../../.internal/research/REFERENSI.md#r64).

**Langkah berikutnya** · [Mini Project — Parser data rusak](../06-mini-project.md).
