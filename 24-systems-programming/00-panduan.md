# Modul 24 — Systems programming

Masuk setelah [proyek Rust](../23-rust-engineering/07-final-project.md). Bangun komponen pemrosesan frame dengan memori yang dapat dijelaskan, eksekusi paralel terbatas, protokol byte di TCP, dan ekspor ke C serta WebAssembly.

1. [Memori, layout dan pointer](01-memori-dan-layout/TEORI.md).
2. [Thread, channel dan sinkronisasi](02-thread-dan-channel/TEORI.md).
3. [Framing dan socket](03-framing-dan-socket/TEORI.md).
4. [FFI, WebAssembly, macro dan profiling](04-ffi-wasm-dan-profil/TEORI.md).
5. [Workspace, gRPC dan benchmark](05-workspace-dan-grpc/TEORI.md).
6. [Mini Project](05-mini-project.md) dan [Final Project](06-final-project.md).

[Crate](lab/Cargo.toml) inti memakai pustaka standar dan fixture loopback. Untuk FFI dan WebAssembly, gunakan C compiler dan target rustup yang sesuai. Tulis invariant untuk pembacaan byte, panjang frame, dan simbol eksternal.

**Langkah berikutnya** · [24.01 — Memori, layout dan pointer](01-memori-dan-layout/TEORI.md).
