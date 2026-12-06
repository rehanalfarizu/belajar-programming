# Rustavel dari fungsi Rust sampai tes rute Axum

Kamu akan menulis satu fungsi Rust yang membuat keputusan, lalu menambahkan rute `GET /api/ping` ke salinan Rustavel. Tujuannya agar kamu bisa menunjuk bagian yang memilih rute, bagian yang membuat respons, dan tes yang membuktikan keduanya. Jika Rust masih baru bagimu, pelajari [program Rust pertama](../../23-rust-engineering/01-cargo-dan-sintaks/TEORI.md) dan [async Rust](../../23-rust-engineering/05-async-dan-layanan/TEORI.md) sebelum mengerjakan bagian framework.

## 1. Ketik fungsi Rust dari berkas kosong

Cek `rustc --version` dan `cargo --version` di terminal. Lab Rustavel memakai Rust dan Cargo 1.94 atau lebih baru. Buat folder pribadi. Pilih nama baru jika folder kegiatan sudah ada.

~~~sh
mkdir -p "$HOME/latihan-akademi/27" &&
mkdir "$HOME/latihan-akademi/27/09-rust-dasar" &&
cd "$HOME/latihan-akademi/27/09-rust-dasar" &&
pwd
~~~

Tekan **⌘N**, ketik kode ini, lalu simpan dengan **⌘S** sebagai `kontrak.rs` di folder yang ditunjukkan `pwd`.

~~~rust
fn layanan_dikenal(layanan: &str) -> bool {
    match layanan {
        "booking" => true,
        _ => false,
    }
}

fn main() {
    let nama = String::from("booking");
    println!("{}", layanan_dikenal(&nama));
}
~~~

| Potongan | Cara membacanya |
| --- | --- |
| `fn` dan `-> bool` | Definisikan fungsi yang mengembalikan nilai benar atau salah. |
| `layanan: &str` | Fungsi meminjam akses baca ke teks. Ia bisa membandingkan isi teks tanpa mengambil alih kepemilikannya. |
| `match` | Cocokkan nilai dengan pola. `"booking"` cocok tepat dengan teks itu. `_` menangani semua nilai lain. |
| `let nama = String::from(...)` | Buat variabel dengan nilai `String` yang memiliki data teksnya. Tipe ditentukan dari hasil fungsi. |
| `&nama` | Pinjam isi `String`. Rust menyesuaikan peminjaman ini menjadi `&str` yang diminta fungsi. |
| `println!("{}", ...)` | Makro `println!` menaruh nilai hasil pada posisi `{}` lalu mencetaknya. |

Ekspresi `match` menjadi hasil fungsi karena berada di akhir blok tanpa titik koma. Prediksi hasil saat inputnya `booking` dan `lain`. Jalankan dua perintah berikut untuk input pertama. Ulangi setelah mengubah nilai dan menyimpannya.

~~~sh
rustc kontrak.rs -o kontrak
./kontrak
~~~

Hasil yang diharapkan adalah `true` untuk `booking` dan `false` untuk `lain`. `rustc` mengompilasi kode menjadi program bernama `kontrak`. `./kontrak` menjalankan hasil kompilasi dari folder aktif. Jika keluaran tetap sama setelah mengedit, periksa apakah kamu menyimpan dan mengompilasi ulang.

## 2. Jalankan router awal pada salinan Rustavel

Di latihan berikut, Cargo mengurus kompilasi dan dependensi. `Cargo.toml` menyebut paket Rustavel yang dipakai. `Cargo.lock` mencatat resolusi versinya. Ambil salinan hanya dari berkas yang diperlukan. Sesuaikan lokasi `lab` jika akademimu berada di tempat lain.

~~~sh
lab="$HOME/Documents/belajar-programming/27-spesialisasi-tambahan/09-rustavel"
mkdir "$HOME/latihan-akademi/27/09-rustavel" &&
cd "$HOME/latihan-akademi/27/09-rustavel" &&
cp -R "$lab"/{Cargo.toml,Cargo.lock,src} . &&
cargo test --locked
~~~

Instalasi pertama membutuhkan akses jaringan untuk mengambil dependensi. `--locked` meminta Cargo memakai lockfile yang sudah ada. Tes awal melewatkan permintaan langsung ke router. Baca bagian `status` di `src/lib.rs` salinan. `Path(layanan): Path<String>` meminta Axum mengambil parameter URL sebagai `String` dan memberi nama `layanan` pada bagian tersebut. `layanan.as_str()` memberi teks pinjaman untuk `match`, seperti eksperimen sebelumnya.

## 3. Tulis tes rute sebelum menulis handler

Buka `src/lib.rs` pada salinan. Ketik tes berikut **di dalam** `mod tests`, sebelum kurung kurawal terakhir. Nama seperti `Request`, `Body`, `StatusCode`, `json!`, dan `to_bytes` sudah dikenalkan oleh impor di berkas itu.

~~~rust
    #[tokio::test]
    async fn ping_menghasilkan_status_siap() {
        let request = Request::get("/api/ping").body(Body::empty()).unwrap();
        let response = router().oneshot(request).await.unwrap();

        assert_eq!(response.status(), StatusCode::OK);
        let body = to_bytes(response.into_body(), 4096).await.unwrap();
        let data: serde_json::Value = serde_json::from_slice(&body).unwrap();
        assert_eq!(data, json!({"status": "siap"}));
    }
~~~

`#[tokio::test]` menandai tes yang dijalankan dengan runtime async Tokio. `async fn` menghasilkan pekerjaan asinkron. `.await` menunggu hasil pekerjaan itu di dalam fungsi async. `oneshot(request)` mengirim satu permintaan ke router. `to_bytes` mengambil badan respons dengan batas 4.096 byte. `unwrap()` mengambil nilai sukses dan menghentikan tes saat ada error. `assert_eq!` membandingkan nilai aktual dengan nilai yang kamu harapkan.

Prediksi status sebelum rute dibuat. Simpan, lalu jalankan `cargo test --locked ping_menghasilkan_status_siap`. Tes gagal karena mendapat `404` ketika mengharapkan `200`.

## 4. Ketik handler dan daftarkan path

Ketik fungsi berikut sebelum fungsi `router`.

~~~rust
async fn ping() -> Json<serde_json::Value> {
    Json(serde_json::json!({"status": "siap"}))
}
~~~

`serde_json::json!` membentuk nilai JSON. `Json<serde_json::Value>` memberi Axum informasi untuk mengubah nilai itu menjadi respons JSON. Respons sederhana itu memakai kode `200`.

Di dalam `routes.group(|group| { ... })`, sisipkan baris berikut setelah pendaftaran rute `/status/{layanan}`.

~~~rust
        group.get("/ping", ping);
~~~

`|group| { ... }` adalah *closure*, yaitu fungsi tanpa nama yang menerima `group`. `group.prefix("/api")` memberi awalan, sehingga `/ping` menjadi `/api/ping`. `group.get` menghubungkan alamat dengan `ping` untuk metode GET. `routes.build()` merakit rute Rustavel menjadi router Axum yang dipakai tes.

Simpan dan jalankan `cargo test --locked`. Sekarang empat tes seharusnya lulus. Coba tambahkan `/api` pada path yang didaftarkan sehingga baris menjadi `group.get("/api/ping", ping);`. Prediksi alamat yang terdaftar dan status yang diterima tes lama. Jalankan ulang, pulihkan `/ping`, lalu buktikan tes kembali lulus.

## 5. Kerjakan tanpa petunjuk baris

Tambahkan rute GET untuk jadwal layanan. Tentukan bentuk JSON dan satu kasus alamat yang salah. Buat tes gagal dahulu. Setelah rute lulus, tulis kembali urutan yang terjadi ketika `oneshot` menerima permintaan. Tunjukkan siapa yang menggabungkan awalan, siapa yang mencocokkan rute, dan siapa yang membentuk JSON.

Jika compiler mengatakan `cannot find function`, periksa ejaan, posisi kurung penutup, dan cakupan modul. Jika tes gagal dengan `404`, hitung kembali path lengkap sebelum mengubah logika handler. Jika Cargo menyebut versi Rust tidak didukung, periksa toolchain yang benar-benar dipakai oleh terminal.

[Kembali ke sesi Rustavel untuk membandingkan dengan Goravel](TEORI.md#latihan-mandiri-dan-bukti-penguasaan).
