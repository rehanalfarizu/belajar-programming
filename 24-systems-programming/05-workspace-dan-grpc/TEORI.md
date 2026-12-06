# 24.05 — Cargo workspace, gRPC, macro dan benchmark

**Prasyarat** · [24.04](../04-ffi-wasm-dan-profil/TEORI.md), [servis Rust](../../23-rust-engineering/05-async-dan-layanan/TEORI.md), dan [protokol backend](../../13-backend-engineering/05-protokol-dan-nest/TEORI.md).

Cargo workspace mengatur paket terpisah dengan lockfile dan direktori build bersama. Satu crate procedural macro harus bertipe `proc-macro`. Macro menerima token, menganalisis bentuk dan menghasilkan token Rust. gRPC memakai kontrak Protobuf, stub client/server, dan HTTP/2. Batas ukuran, validasi domain, timeout dan shutdown tetap ada. Criterion membandingkan sampel dari kode release, dengan warm-up, input dan iterasi yang dicatat.

## Bangun kontrak yang sangat kecil

Baca [`metrics.proto`](../lanjutan/servis/proto/metrics.proto). Prediksi hasil permintaan `[5, 7]`, array kosong dan 65 elemen. Pada `.proto`, nomor field menjadi bagian wire format. Gunakan nomor yang belum pernah dipakai untuk field baru. [Build script](../lanjutan/servis/build.rs) memanggil compiler Protobuf dari dependency build, sehingga untuk fixture kamu tidak perlu menaruh `protoc` pada PATH.

## Praktik terbimbing

Jalankan `cargo test --manifest-path 24-systems-programming/lanjutan/Cargo.toml --workspace`. Baca [server](../lanjutan/servis/src/lib.rs), tes [gRPC](../lanjutan/servis/tests/grpc.rs), serta [derive](../lanjutan/derive/src/lib.rs). Ikuti alur socket sampai handler. Bandingkan `RecordName` manual dengan derive dan lacak bagaimana parameter generik dipertahankan. Tracing mencatat nama operasi dan jumlah bacaan tanpa menyalin payload.

## Latihan mandiri dan debugging

Jalankan `cargo bench --manifest-path 24-systems-programming/lanjutan/Cargo.toml --bench penjumlahan`. [Benchmark](../lanjutan/servis/benches/penjumlahan.rs) memeriksa kesetaraan lalu membandingkan iterasi serial dan empat thread baru pada setiap panggilan. Prediksi kapan kerja untuk membuat thread lebih mahal daripada penjumlahan. Ukur ukuran lain di salinan dan bandingkan dengan strategi pool atau aplikasi yang sudah punya worker.

Untuk gagal build, buka diagnostic `build.rs` lalu cek lokasi `.proto` dan target vendored compiler. Untuk kegagalan runtime, periksa status gRPC, batas body dan deadline. Tambah satu kasus ukuran maksimal dan cek apakah batas ditolak pada nilai berikutnya.

## Bukti penguasaan

Jalankan `cargo test --manifest-path 24-systems-programming/lanjutan/Cargo.toml --workspace`. Serahkan jejak RPC normal dan gagal, penjelasan macro, serta ukuran input dan hasil benchmark. Rujukan [Rust](../../.internal/research/REFERENSI.md#r37), [pustaka standar](../../.internal/research/REFERENSI.md#r57), [Tonic](https://github.com/hyperium/tonic) dan [Criterion](https://bheisler.github.io/criterion.rs/book/getting_started.html).

**Langkah berikutnya** · [Mini Project — Forwarder frame lokal](../05-mini-project.md).
