# 24.03 — Framing dan socket lokal

**Prasyarat** · [24.02](../02-thread-dan-channel/TEORI.md) dan [jaringan](../../21-infrastruktur-dan-networking/03-jalur-koneksi/TEORI.md).

TCP membawa stream. Satu pembacaan dapat mengembalikan bagian dari pesan, sehingga aplikasi perlu menetapkan framing. Format lab memakai panjang payload dua byte big-endian dan maksimum 1.024 byte. Baca panjang dan cek kuota sebelum mengalokasikan. `write_all` menyelesaikan seluruh buffer atau memberi error. `read_exact` menyelesaikan input yang diminta atau melaporkan error seperti `UnexpectedEof`.

## Bangun frame dari byte

~~~rust
let len = u16::from_be_bytes([0, 4]);
assert_eq!(len, 4);
~~~

Prediksi bila payload hanya tiga byte. Setelah mencoba rangkai byte sendiri, bandingkan dengan [frame.rs](../lab/src/frame.rs). Lacak dua frame berurutan dan bahas mengapa konversi endianness independen dari CPU. Gunakan timeout pada socket yang kamu miliki.

## Praktik terbimbing

Baca [tes loopback](../lab/tests/loopback.rs). Server mengikat port dinamis, thread hanya melayani satu klien dan koneksi punya deadline. Jelaskan perbedaan unit test dengan `&[u8]` dan integrasi socket. Ubah buffer fixture sehingga header valid tetapi payload berakhir lebih cepat. Cocokkan error.

## Latihan mandiri dan debugging

Tambahkan versi frame dan satu test versi tak dikenal. Buat pembaca yang mengembalikan satu byte per pemanggilan untuk mereproduksi short read secara deterministik. Jika pembaca menunggu terus, cek panjang yang dinyatakan, batas payload, EOF dan timeout. Pada layanan nyata protokol juga memerlukan autentikasi, rate limit, dan observabilitas.

## Bukti penguasaan

Jalankan `cargo test --manifest-path 24-systems-programming/lab/Cargo.toml`. Serahkan skema wire, trace frame rusak, dan uji loopback. Rujukan [pustaka standar](../../.internal/research/REFERENSI.md#r57) dan [kontrak HTTP pembanding](../../.internal/research/REFERENSI.md#r25).

**Langkah berikutnya** · [24.04 — ABI, WebAssembly dan profiling](../04-ffi-wasm-dan-profil/TEORI.md).
