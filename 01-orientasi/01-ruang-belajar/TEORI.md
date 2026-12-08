# 01.01 — Kenali ruang belajarmu

**Tujuan** · Buktikan kamu bisa menemukan folder akademi dan menjalankan perintah untuk memeriksa Node.js.

**Prasyarat** · Jalankan langkah membuka workspace di [halaman awal](../../00-MULAI-DI-SINI.md). Gunakan [panduan modul](../00-panduan.md) jika ingin melihat urutan latihan.

## Apa yang sedang kamu buka?

VS Code adalah editor untuk membaca dan mengubah berkas. **Explorer** adalah daftar berkas pada panel kiri. Folder adalah pengelompokan berkas. Workspace berisi pengaturan untuk ruang kerja ini. `00-MULAI-DI-SINI.md` adalah sebuah berkas teks; bagian `.md` di akhir namanya disebut **ekstensi** dan menandai format Markdown.

Saat VS Code membuka dan menampilkan berkas, CPU menjalankan instruksi mesin, RAM menampung data yang sedang dipakai, dan penyimpanan seperti SSD menahan berkas yang sudah disimpan. Ketiganya adalah perangkat fisik (*hardware*). VS Code dan macOS adalah *software*. macOS adalah sistem operasi yang mengatur bagaimana program memakai perangkat dan mengakses berkas.

## Tutorial kecil — Periksa folder kerja dan Node.js

Masalahnya sederhana. Sebelum menjalankan program, kita perlu tahu lokasi pencarian terminal dan apakah terminal bisa menemukan Node.js. Terminal adalah panel untuk mengetik perintah. Di dalamnya ada program bernama *shell* yang membaca dan menjalankan perintah. Node.js menyediakan lingkungan eksekusi atau *runtime* untuk JavaScript di luar browser.

1. Pilih **Terminal → New Terminal** di VS Code. Abaikan teks awal yang muncul sebelum kursor, atau *prompt*.
2. Ketik `pwd`, lalu tekan **Enter**. Tiga huruf itu adalah nama perintah yang menampilkan alamat folder kerja. Prediksi ujung alamatnya. Hasil yang diharapkan berakhir dengan `belajar-programming`.
3. Ketik `node --version` lalu tekan **Enter**. `node` adalah nama program. Satu spasi memisahkannya dari `--version`. Dua tanda minus memperkenalkan opsi bernama `version`.
4. Periksa hasil. Contoh versi yang dipakai untuk memeriksa akademi adalah `v24.11.1`. Angka dapat berbeda. Akademi memakai Node.js 24.2.0 atau lebih baru.

| Urutan | Masukan | Yang dilakukan | Hasil |
| --- | --- | --- | --- |
| 1 | `pwd` | Shell membaca folder kerja terminal. | Alamat folder. |
| 2 | `node --version` | Shell mencari Node, lalu Node membaca opsi versi dan keluar. | Satu baris versi. |

Prediksi apa yang akan berubah jika perintah versi dijalankan di folder lain pada terminal yang sama. Bandingkan dua perintah itu. Uji juga `node -v`, bentuk pendek opsi yang sama, lalu cocokkan hasilnya dengan `node --version`.

### Temukan penyebab sebelum mengubah pengaturan

Folder kerja adalah lokasi awal yang dipakai terminal untuk membaca alamat relatif. Tab editor dapat membuka berkas dari subfolder walaupun terminal masih berada di akar akademi. Saat `pwd` menampilkan alamat akar, perintah `node 01-orientasi/02-contoh-sapaan.js` akan mencari berkas berdasarkan alamat itu. Jika kamu mengganti folder kerja, Node yang dijalankan biasanya tetap sama, sementara alamat menuju berkas harus dihitung dari lokasi baru.

| Yang terlihat | Bukti berikutnya |
| --- | --- |
| Explorer sudah membuka akademi dan `pwd` berakhir dengan `belajar-programming`. | Catat alamat itu sebagai titik awal untuk perintah relatif berikutnya. |
| Explorer tepat, tetapi `pwd` berakhir dengan nama folder lain. | Buka terminal baru dari workspace dan ulangi `pwd`. Cocokkan sebelum menjalankan contoh. |
| Shell menampilkan `command not found: node`. | Jalankan `command -v node` untuk melihat apakah shell bisa menemukan program. Cocokkan hasil dengan terminal macOS, lalu catat kedua keadaan pada jurnal. |

`command -v node` menanyakan cara shell menemukan nama `node`. Pada instalasi biasa, hasilnya adalah alamat program yang ditemukan dalam daftar lokasi pencarian shell. `node --version` memulai program itu dan meminta versinya. Keduanya menjawab pertanyaan yang berbeda tentang hasil sebelum menjalankan JavaScript.

## Praktik terbimbing

Buat berkas percobaan di Explorer. Klik kanan folder `01-ruang-belajar`, pilih **New File**, beri nama `catatan-orientasi-saya.txt`, lalu tekan Enter. Jika sudah berisi pekerjaanmu, pilih nama baru. Ketik satu kalimat yang kamu pilih dan tekan **⌘S** untuk menyimpan. Sebelum menutup tab, perkirakan isi yang akan terlihat saat dibuka kembali. Tutup tab, buka berkas yang sama, lalu cocokkan isi dan namanya. `.txt` menandai teks biasa. Gunakan Activity Monitor di macOS untuk menemukan VS Code pada tab CPU atau Memory. Catat indikator yang kamu lihat, misalnya kolom memori.

## Praktik mandiri

Kamu diminta menjelaskan tiga peran perangkat dalam ruang belajar. Isi [latihan peran perangkat](latihan.txt) dengan satu istilah pada setiap `TODO`. Gunakan `CPU`, `RAM`, dan `SSD`, masing-masing sekali. Pertahankan label dan satu spasi sesudahnya. Simpan dan buka lagi. Periksa bahwa tiga label masih ada dan setiap istilah cocok dengan peran pada labelnya. Catat di jurnal apa yang terjadi ketika suatu catatan belum sempat disimpan. Jelaskan dari mana bukti itu berasal.

## Diagnosis dan pemeriksaan

Jika `pwd` menunjukkan folder lain, buka workspace dari halaman awal dan pakai terminal baru. Jika `node --version` menghasilkan `command not found`, cek ejaan, lalu ulangi di aplikasi Terminal macOS. Jika hasilnya berbeda, catat kedua hasil untuk mendiagnosis konfigurasi. Simpan versi yang benar-benar tampil, pesan error asli bila ada, dan satu pengamatan perangkat di [jurnal](../../30-progres-belajar/JURNAL.md).

Selesai jika kamu bisa menunjukkan lokasi folder kerja, hasil versi, dan menjelaskan apa yang masih tersedia setelah VS Code ditutup.

<details>
<summary>Pemeriksaan otomatis untuk pemelihara</summary>

Perintah `node --test 01-orientasi/01-ruang-belajar/uji.test.mjs` memeriksa tiga label latihan.

</details>

**Langkah berikutnya** · [02 — Tulis dan jalankan program pertama](../02-program-pertama.md).

**Rujukan** · [R01](../../.internal/research/REFERENSI.md#r01), [R02](../../.internal/research/REFERENSI.md#r02), [R03](../../.internal/research/REFERENSI.md#r03), [R04](../../.internal/research/REFERENSI.md#r04), [R06](../../.internal/research/REFERENSI.md#r06).
