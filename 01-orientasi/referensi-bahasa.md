# Referensi cepat bahasa dan format

Buka bagian yang sedang dipakai pada sesi utama. Mulai dari istilah yang sedang membingungkan, baca contoh, lalu cari versi yang sesuai di dokumentasi resmi. Istilah dan keyword di bawah adalah yang paling relevan untuk latihan awal. Cari daftar lengkap pada rujukan tiap bagian.

## JavaScript

Bahasa pemrograman dinamis untuk perilaku web dan layanan. Mesin JavaScript mengurai sumber dan menjalankan kode. Browser memberi DOM; Node.js memberi API seperti filesystem. Modul `.mjs` adalah ESM di Node. `npm` mengelola paket. Untuk perintah singkat, pakai pustaka bawaan dahulu.

| Kebutuhan | Bentuk yang bisa dicari |
| --- | --- |
| Pengikatan dan alur | `const`, `let`, `if`, `else`, `switch`, `for`, `while`, `break`, `continue` |
| Fungsi dan modul | `function`, `return`, `import`, `export`, `async`, `await` |
| Error | `try`, `catch`, `throw`, `finally` |
| Operator | `=` mengikat atau menetapkan nilai sesuai konteks, `===` membandingkan tanpa konversi tipe, `&&` dan `\|\|` mengevaluasi bersyarat, `??` memilih nilai cadangan untuk null/undefined |
| Nilai | string, number, boolean, null, undefined, bigint, symbol, object |
| Bawaan bahasa | `Array`, `Map`, `Set`, `Date`, `Math`, `JSON`, `Promise`, `Error` |

Untuk sintaks dan output, buka [03.01](../03-javascript-dasar/01-halo-dunia/TEORI.md) dan [03.12](../03-javascript-dasar/12-tata-bahasa/TEORI.md). Jika kode berhenti dengan SyntaxError, cek tanda kutip atau pembatas. Untuk nilai yang keliru, lacak tipe dan prioritas operator. Periksa `number` dari input eksternal sebelum berhitung. Gunakan struktur katalog sumber [R08](../.internal/research/REFERENSI.md#r08), [R09](../.internal/research/REFERENSI.md#r09), dan [R07](../.internal/research/REFERENSI.md#r07).

## HTML

Markup untuk struktur dokumen dan makna konten. Browser membuat DOM saat mengurai sumber. Kata yang dicari biasanya nama elemen dan atribut, seperti `main`, `section`, `label`, `input`, `table`, `alt`, `lang`, `id`, `href`, dan `for`. `<label for="stock">Stok</label>` menunjuk input yang id-nya stock. Teks dalam atribut dan elemen berbeda konteks. Setelah membuka sumber di browser, gunakan tab Elements untuk memeriksa pohon. Untuk formulir, verifikasi label dan navigasi keyboard.

Mulai dari [formulir stok](../10-javascript-browser/01-formulir-stok/TEORI.md) dan cari spesifikasi [R26](../.internal/research/REFERENSI.md#r26), [R49](../.internal/research/REFERENSI.md#r49), dan [R27](../.internal/research/REFERENSI.md#r27).

## CSS

Bahasa stylesheet deklaratif untuk tampilan dan layout. Cari selector `.kelas`, `#id`, `:focus-visible` dan `::before`, serta properti `display`, `gap`, `padding`, `color`, dan nilai `grid`, `flex`, `auto`. Satuan seperti `rem` dan `px` membentuk panjang; persentase tergantung konteks properti. Browser menghitung gaya setelah mencocokkan aturan dan cascade. `.status { color: #163b65; }` menggunakan selector kelas, property warna dan nilai warna.

Jika gaya tidak muncul, cek file, selector, deklarasi dan gaya yang menang melalui Computed Styles. Mulai dengan aturan yang mudah ditelusuri. Gunakan [formulir stok](../10-javascript-browser/01-formulir-stok/TEORI.md), [R50](../.internal/research/REFERENSI.md#r50), [R54](../.internal/research/REFERENSI.md#r54), dan [R75](../.internal/research/REFERENSI.md#r75).

## TypeScript

Bahasa JavaScript dengan sintaks tipe dan pemeriksa statis. Cari `type`, `interface`, `unknown`, `never`, `keyof`, `satisfies`, `|` untuk union, `&` untuk intersection, dan `<T>` untuk parameter tipe generik. Contoh `type Quantity = number | null` menyatakan dua kemungkinan. `Partial<T>`, `Pick<T, K>`, dan `Record<K, T>` adalah utility types. Structural typing membandingkan bentuk yang dibutuhkan dalam konteks. `strict` membantu mendeteksi pemakaian yang belum aman. Masukan API perlu guard yang berjalan saat runtime.

Saat muncul diagnostic, baca file, posisi, tipe aktual dan tipe yang diminta. Coba narrowing daripada type assertion yang melewati pembuktian. Jalankan [lab tipe dan validasi](../11-typescript/01-tipe-dan-validasi/TEORI.md). Rujukan [R28](../.internal/research/REFERENSI.md#r28), [R74](../.internal/research/REFERENSI.md#r74), dan [R76](../.internal/research/REFERENSI.md#r76).

## SQL

Bahasa deklaratif untuk data relasional. PostgreSQL mengurai statement, merencanakan, dan mengeksekusi query. Simpan query dalam `.sql` dan jalankan terhadap database praktik yang terpisah. Cari DDL (`CREATE`, `ALTER`), manipulasi data (`INSERT`, `UPDATE`, `DELETE`), query (`SELECT`, `WITH`), izin (`GRANT`, `REVOKE`), transaksi (`BEGIN`, `COMMIT`, `ROLLBACK`). Gunakan string berpetik tunggal, biasanya nama tanpa petik, dan tipe seperti `integer`, `numeric`, `text` dan `timestamptz`. `IS NULL` memeriksa ketiadaan. `COUNT(*)` menghitung baris.

Mulai dengan query baca yang dapat diperiksa, seperti `SELECT 2 * 3 AS units;`, dengan satu baris bernilai 6. Hasil query tanpa `ORDER BY` tidak mempunyai urutan keluaran yang dijamin. Gunakan parameter untuk nilai dari pengguna, tanda kutip yang sesuai, dan `EXPLAIN` untuk rencana. Topik dan proyek database ada di [cakupan SQL](../.internal/CAKUPAN.md#m13), [R55](../.internal/research/REFERENSI.md#r55), dan [R31](../.internal/research/REFERENSI.md#r31).

## Rust

Bahasa kompilasi yang memberi kendali terhadap sumber daya. `rustc` memeriksa tipe dan aturan peminjaman sebelum membuat executable. `Cargo` mengelola proyek, build dan tes. Cari `let`, `mut`, `fn`, `match`, `struct`, `enum`, `trait`, `impl`, `use`, `mod`, `&T` dan `&mut T`, serta operator `?` untuk propagasi hasil yang kompatibel. Tipe utama mencakup `i32`, `usize`, `bool`, `String` dan `&str`. `Vec`, `Option`, `Result`, dan `std::fs` ada di pustaka standar. `println!("Halo");` memakai macro; tanda seru menandai pemanggilan macro.

Periksa `rustc --version` dan `cargo --version` ketika memulai jalur. Baca nomor diagnostic, span sumber, dan penjelasan compiler. Mulai dengan satu crate. Jangan menambah cloning atau `unsafe` hanya untuk melewati diagnostic. Ikuti [cakupan Rust](../.internal/CAKUPAN.md#m20), [R37](../.internal/research/REFERENSI.md#r37), [R56](../.internal/research/REFERENSI.md#r56), dan [R57](../.internal/research/REFERENSI.md#r57).

## Bash dan shell

Bahasa otomasi yang shell tafsirkan untuk menjalankan perintah. Cari `if`, `then`, `fi`, `for`, `done`, `case`, `esac`, built-in `printf` dan `read`, `$?`, `"$@"`, `|` untuk pipeline, dan `>` atau `2>` untuk redireksi. Input umumnya teks dan argumen. `printf '%s\n' "$1"` menyimpan spasi pada argumen pertama. Periksa interpreter yang dipakai dan versi sebelum mengandalkan fitur spesifik. Pisahkan hasil biasa dari error dan pertahankan kutip pada path.

Jalankan [praktikum Bash](../21-infrastruktur-dan-networking/01-argumen-shell/TEORI.md) dan cari arti sintaks di [R52](../.internal/research/REFERENSI.md#r52).

## JSON

Format data dengan object, array, string, number, boolean dan null. `{"stock":0,"active":false}` memuat literal teks berkutip ganda, angka, dan boolean. Tanda `:` memasangkan kunci dan nilai; koma memisahkan anggota. JSON tidak menyediakan operator, komentar, fungsi atau keyword pengendali alur. `JSON.parse` dan `JSON.stringify` adalah API JavaScript untuk membaca dan menghasilkan representasinya. Periksa error parsing dari awal posisi yang dilaporkan, lalu uji kontrak data secara terpisah.

Lihat [praktikum JSON](../05-javascript-lanjutan/02-json/TEORI.md), [validasi input](../05-javascript-lanjutan/03-penanganan-error/TEORI.md), dan [R47](../.internal/research/REFERENSI.md#r47).

## YAML

Format data dengan scalar, mapping, dan sequence. Gunakan `name: toko`, indentasi spasi untuk cabang, `-` untuk elemen daftar, dan `#` untuk komentar. Jenis nilai bergantung pada schema yang digunakan program. Cari tanda kutip, block scalar, dan alias hanya saat diperlukan. Jika parser menolak dokumen, cocokkan indentasi satu tingkat dan pakai pemeriksa schema sesudah parsing. Kunci layanan dan rahasia memiliki tempat penyimpanan berbeda.

Buka [konfigurasi YAML](../22-devops-dan-cloud/01-konfigurasi-yaml/TEORI.md), [R51](../.internal/research/REFERENSI.md#r51), dan [R82](../.internal/research/REFERENSI.md#r82).

## Markdown

Markup teks yang dirender sebagai dokumen. Cari heading, daftar, tautan, inline code, dan fenced code block. Tanda `#` dengan spasi membentuk heading, `-` dengan spasi membuat item daftar. Markdown tidak mempunyai tipe data atau operator hitung. Pembaca dapat merender Markdown mengikuti CommonMark atau dialek seperti GitHub Flavored Markdown. Cek preview untuk pembatas blok, indentasi, dan tautan.

Gunakan [praktik Markdown jurnal](markdown-jurnal.md) dan [R53](../.internal/research/REFERENSI.md#r53).

## Bahasa pilihan

| Bahasa | Kapan dipakai | Sintaks awal dan alat pembanding |
| --- | --- | --- |
| PHP | Backend dan Laravel setelah HTTP | `$name`, `function`, `match`, `namespace`, `try/catch`; array, string, int dan null; CLI `php -l` dan Composer saat proyek butuh paket. Untuk error tipe baca inference nilai aktual dan rujukan [R67](../.internal/research/REFERENSI.md#r67). |
| Python | Otomasi, data dan evaluasi AI | `def`, `if`, `for`, `with`, `try/except`; indentasi membentuk blok; list/dict, `json`, `pathlib`, `unittest`. Jika modul absen cek interpreter virtual environment. [R68](../.internal/research/REFERENSI.md#r68). |
| Go | Tooling dan layanan setelah paham HTTP dan tugas concurrent | `package`, `func`, `:=`, `type`, `interface`, `go`, `chan`; slice/map, `net/http` dan `testing`. Periksa `go test` serta pengembalian `error`. [R69](../.internal/research/REFERENSI.md#r69). |

Gunakan [matriks kurikulum](../.internal/CAKUPAN.md#penguasaan-bahasa-dan-teknologi) untuk melihat prasyarat, status dan praktikum tiap jalur.
