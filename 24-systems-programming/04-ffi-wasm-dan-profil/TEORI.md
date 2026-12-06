# 24.04 — ABI, WebAssembly dan profiling

**Prasyarat** · [24.03](../03-framing-dan-socket/TEORI.md) dan [baseline profil](../../20-performance-dan-scalability/01-baseline-dan-profil/TEORI.md).

ABI menentukan antara lain aturan pemanggilan dan representasi nilai lintas library. `extern "C"` memilih ABI C. `#[unsafe(no_mangle)]` mengekspos nama simbol apa adanya, dengan syarat nama itu unik. Fungsi fixture menerima dan mengembalikan `u32` tanpa pointer atau panic. Untuk pointer FFI nyata, dokumentasikan null, panjang, alignment, ownership, alokasi dan lifetime, serta cegah panic melewati batas. WASM punya boundary impor/ekspor dan linear memory sendiri.

## Bangun perbandingan tiga pemanggil

Baca [fungsi Rust](../lab/src/lib.rs), [program C](../lab/panggil.c) dan [uji WASM](../lab/uji-wasm.mjs). Prediksi `3 × 4` dan kondisi overflow tersaturasi. Jalankan `cargo test --manifest-path 24-systems-programming/lab/Cargo.toml` untuk kontrak Rust. Pasang target `rustup target add wasm32-unknown-unknown`, lalu jalankan `cargo build --manifest-path 24-systems-programming/lab/Cargo.toml --release --target wasm32-unknown-unknown`. Periksa hasil melalui `node 24-systems-programming/lab/uji-wasm.mjs 24-systems-programming/lab/target/wasm32-unknown-unknown/release/akademi_sistem.wasm`. Bila `CARGO_TARGET_DIR` diatur, gunakan path artefak dari lokasi tersebut.

## Praktik terbimbing

Bangun native lewat `cargo build --manifest-path 24-systems-programming/lab/Cargo.toml --release`. Pada macOS, buat `binary_dir=$(mktemp -d)` dan tautkan C menggunakan `cc 24-systems-programming/lab/panggil.c -L24-systems-programming/lab/target/release -lakademi_sistem -Wl,-rpath,"$PWD/24-systems-programming/lab/target/release" -o "$binary_dir/uji-abi"`, lalu jalankan `"$binary_dir/uji-abi"`. Pada Linux gunakan nama pustaka yang dihasilkan target Linux dan rpath fixture setempat. `macro_rules!` memetakan pola token ke kode, sedangkan procedural macro memproses token di crate `proc-macro`. Bandingkan derive Serde dengan implementasi manual yang sungguh dibutuhkan.

## Latihan mandiri dan debugging

Tentukan batas ABI kedua yang eksplisit untuk status overflow, lalu bandingkan biaya mengubah caller. Ulangi pengukuran serial/paralel pada build release. Bila memakai profiler atau Criterion, tulis ukuran input, frekuensi pengulangan dan hasil agregat. Bila linker gagal, cek arsitektur, format objek, lokasi library dan simbol ekspor. Jika WASM tak dapat dimuat, cek target dan impor yang diperlukan.

## Bukti penguasaan

Jalankan `cargo test --manifest-path 24-systems-programming/lab/Cargo.toml` serta smoke yang sesuai target. Serahkan kontrak ABI, hasil Rust dan minimal satu pemanggil eksternal. Catat alat atau target yang belum diuji. Rujukan [Rust Book](../../.internal/research/REFERENSI.md#r37) dan [pustaka standar](../../.internal/research/REFERENSI.md#r57).

**Langkah berikutnya** · [24.05 — Cargo workspace, gRPC, macro dan benchmark](../05-workspace-dan-grpc/TEORI.md).
