# Modul 23 — Rust engineering

Masuk setelah [Proyek D](../22-devops-dan-cloud/07-final-project.md). Target modul ini adalah membangun parser yang dapat dipakai CLI dan server. Gunakan Cargo, baca diagnostic compiler, dan jelaskan kapan data dipinjam. Lab memakai edisi 2024 dengan Rust 1.85 atau lebih baru. Jalankan `rustc -V` dan `cargo -V` untuk mencatat lingkungan.

1. [Cargo dan sintaks](01-cargo-dan-sintaks/TEORI.md).
2. [Ownership dan lifetime](02-ownership/TEORI.md).
3. [Pemodelan dan parser](03-model-dan-parser/TEORI.md).
4. [Trait, generics dan koleksi](04-trait-dan-koleksi/TEORI.md).
5. [Async, Tokio, Axum dan Serde](05-async-dan-layanan/TEORI.md).
6. [Mini Project](06-mini-project.md) dan [Final Project](07-final-project.md).

[Crate parser](lab/Cargo.toml) hanya memakai pustaka standar. [Crate servis](servis/Cargo.toml) memakai dependency yang diambil saat setup pertama. Gunakan salinan saat menjalankan eksperimen compiler. Cek compiler, format, Clippy, lalu tes sebelum mengevaluasi kode.

**Langkah berikutnya** · [23.01 — Cargo dan sintaks Rust](01-cargo-dan-sintaks/TEORI.md).
