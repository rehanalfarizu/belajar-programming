# 27.06 — Bahasa Go dari fungsi ke program terminal

**Cara belajar** · Baca teori untuk memahami alat Go, model eksekusi, dan cara memilih tipe data. Lanjutkan ke [praktikum](TUTORIAL.md) saat siap menerapkan konsepnya.

**Prasyarat** · [Python dan Go](../03-python-dan-go/TEORI.md), [fungsi](../../03-javascript-dasar/09-fungsi/TEORI.md) dan terminal yang dapat menjalankan Go. Gunakan Go 1.22 atau lebih baru untuk lab ini. [Panduan pemasangan Go](https://go.dev/doc/install).

**Tujuan** · Menjelaskan bagaimana daftar barang berubah menjadi total per kode, lalu menguji data yang ditolak.

## Apa itu Go dan masalah apa yang ditanganinya?

Go adalah bahasa pemrograman bertipe statis. Setiap nilai memiliki tipe yang dapat diperiksa sebelum program berjalan. Dalam program stok, compiler bisa memeriksa bahwa angka unit dapat dijumlahkan dan bahwa kode barang dipakai sebagai teks. Keputusan bisnis seperti apakah stok negatif boleh diterima tetap menjadi tugas program yang kamu tulis.

Go banyak dipakai untuk layanan jaringan, perintah terminal, dan alat infrastruktur. Ketiganya membutuhkan cara untuk membaca masukan, mengolah data, menangani kegagalan, serta menghasilkan keluaran yang dapat dipakai program lain. Alat seperti `go build` memudahkan distribusi program sebagai executable untuk sistem dan arsitektur yang dipilih. Aplikasi tetap memerlukan konfigurasi, file data, atau layanan yang memang digunakan saat berjalan. [Pengantar Go dan kasus pemakaian](https://go.dev/solutions/), [spesifikasi bahasa Go](../../.internal/research/REFERENSI.md#r69).

## Dari berkas sumber sampai proses berjalan

1. Kamu menulis kode sumber dalam berkas `.go`. Berkas dalam paket mendeklarasikan `package` di bagian atas.
2. Perintah `go` menemukan modul melalui `go.mod`, memuat paket yang diimpor, lalu memeriksa sintaks dan tipe.
3. Compiler menerjemahkan paket, dan linker merakit executable. Untuk program biasa, paket `main` dan fungsi `main()` memberi titik masuk.
4. Sistem operasi menjalankan executable sebagai proses. Runtime Go membantu mengelola memori dan menjadwalkan goroutine jika program memilikinya. Pemanggilan `fmt.Println` menulis ke keluaran standar yang terlihat di terminal.

| Perintah atau alat | Peran dan alasan pemakaiannya |
| --- | --- |
| `go run .` | Kompilasi dan jalankan program pada paket di folder aktif. Cocok untuk percobaan pendek. |
| `go build` | Kompilasi paket. Pada paket `main`, hasilnya dapat berupa executable yang bisa dijalankan kembali. |
| `go fmt ./...` | Rapikan kode sesuai format Go untuk paket di folder ini dan subfoldernya. |
| `go test ./...` | Kompilasi dan jalankan tes paket beserta tes paket di subfolder. |
| `go vet ./...` | Temukan pola yang mencurigakan, misalnya format cetak yang tidak sesuai dengan jenis nilainya. |

Jika terminal melaporkan error tipe, program belum sempat membaca data. Jika program mencetak pesan tentang unit negatif, kode sudah berjalan dan mencapai aturan validasi. Bedakan dua tahap itu agar kamu tahu tempat pertama untuk mencari penyebab. [Dokumentasi perintah Go](https://pkg.go.dev/cmd/go), [Effective Go](https://go.dev/doc/effective_go).

## Package, modul, dan pustaka

**Package** adalah satuan pengelompokan fungsi, tipe, dan nilai. **Modul** adalah kumpulan package yang berbagi satu `go.mod`. **Pustaka standar** ikut tersedia lewat toolchain. Contohnya `fmt` untuk format teks, `strconv` untuk mengubah teks ke angka, `encoding/json` untuk membaca atau menulis JSON, `net/http` untuk HTTP, dan `testing` untuk tes.

Pada lab, package yang dipakai program terminal menyediakan tipe `Barang` dan fungsi `Ringkas`. Huruf besar pertama menandai nama yang dapat diakses paket lain. Folder `cmd/demo` berisi program yang mengimpor package stok. Perubahan implementasi stok bisa diuji melalui test package tanpa menjalankan program terminal.

Untuk paket dari luar pustaka standar, `go.mod` menyatakan modul yang dibutuhkan dan versi yang dipilih. Bila ada, `go.sum` menyimpan checksum untuk memeriksa integritas isi modul. Lab stok memakai pustaka standar, sedangkan lab framework memperlihatkan bagaimana modul luar masuk melalui import. [Referensi go.mod](https://go.dev/doc/modules/gomod-ref).

## Tipe, variabel, dan cara membaca ekspresi Go

| Unsur | Arti | Contoh dan akibatnya |
| --- | --- | --- |
| `var unit int` | Deklarasi dengan tipe jelas. | Nilai awal `unit` adalah `0`. |
| `kode := "A"` | Deklarasi singkat di dalam fungsi. | Go menyimpulkan jenis `string` dari nilai awal. |
| `unit = 4` | Ubah nilai yang sudah dideklarasikan. | Variabel `unit` tetap bertipe `int`. |
| `const batas = 10` | Nama untuk nilai konstan. | Cocok untuk batas yang ditetapkan saat kode disusun. |
| `unit < 0` dan `kode == ""` | Bandingkan dua nilai. | Masing-masing menghasilkan `bool` yang dapat diperiksa dengan `if`. |
| `&&`, `||`, dan `!` | Gabungkan atau balik kondisi. | `kode == "" || unit < 0` benar jika salah satu aturan dilanggar. |

`int` cocok untuk unit bulat. Gunakan representasi pecahan ketika nilai memang bermakna pecahan. Konversi tipe menyatakan perubahan representasi secara eksplisit. `int(2.0)` pada konstanta diizinkan karena nilainya bulat. Sebuah nilai `float64` dari perhitungan yang dikonversi ke `int` kehilangan bagian pecahannya.

`string` menyimpan urutan byte yang tidak dapat diubah melalui indeks. Untuk tulisan UTF-8, `len(teks)` menghitung byte. Perulangan `for ... range` atas teks membaca kode Unicode sebagai `rune`. Selisih ini penting ketika menghitung panjang nama yang mengandung aksen atau simbol. [Spesifikasi Go](../../.internal/research/REFERENSI.md#r69).

## Memilih bentuk data dan alur kendali

| Bentuk | Gunakan ketika | Yang terjadi pada lab stok |
| --- | --- | --- |
| `[3]int` | Jumlah elemen tetap dan menjadi bagian tipe. | Cocok untuk tiga bilangan yang selalu hadir. |
| `[]Barang` | Jumlah elemen dapat berbeda untuk setiap masukan. | Satu baris data menjadi satu nilai `Barang` dalam slice. |
| `struct` | Beberapa field punya nama dan tipe berbeda. | `Kode` dan `Unit` mewakili satu baris barang. |
| `map[string]int` | Perlu mencari nilai menggunakan kunci. | Setiap kode barang menunjuk total unitnya. |

Perulangan `for` mengulang pekerjaan. `range` membantu memperoleh indeks dan elemen pada slice. Satu putaran membaca satu barang, memeriksa aturan masukan, lalu mengubah satu entri map. `if` digunakan untuk aturan yang perlu ditolak saat itu juga. `switch` membantu ketika suatu nilai dapat masuk beberapa kasus yang jelas, misalnya kode status.

Map merupakan pilihan yang tepat ketika jumlah total diambil berdasarkan kode. Nilai nol untuk kunci yang belum ada memungkinkan penambahan pertama dan berikutnya memakai operasi yang sama. Jika kamu perlu membedakan kunci yang absen dari kunci bernilai nol, ambil dua hasil melalui `nilai, ada := total[kode]`. Urutan perulangan map tidak dijamin. Saat urutan tampilan penting, susun daftar kunci dan urutkan sebelum mencetak.

## Fungsi, metode, interface, dan error

Fungsi memisahkan logika menjadi pekerjaan yang bisa dipanggil dan diuji. Dalam `Ringkas(daftar []Barang) (map[string]int, error)`, parameter menjelaskan bentuk input, dan dua tipe hasil menjelaskan cara memanggil fungsi dengan aman. Nilai `nil` pada posisi `error` berarti berhasil. Jika `err != nil`, pemanggil dapat menolak permintaan, berhenti, atau meneruskan error dengan konteks yang membantu.

Metode adalah fungsi yang memiliki *receiver*, yaitu nilai dengan tipe yang menerima pemanggilan metode. Bentuk `func (b Barang) Nama() string` mengaitkan metode dengan `Barang`. Receiver bertipe pointer memungkinkan metode mengubah nilai yang dirujuk. Interface mendeskripsikan kemampuan melalui metode. Suatu tipe memenuhi interface jika metode yang diperlukan cocok. Contoh `io.Writer` dipakai saat fungsi hanya perlu menulis byte. Berkas dan buffer bisa memenuhi kontrak itu sehingga fungsi mudah diuji dengan tujuan penulisan yang berbeda.

Bedakan kegagalan yang wajar dari masalah yang membuat alur program tidak dapat diteruskan. Unit negatif, input yang gagal dibaca, dan file yang tidak ditemukan adalah contoh yang umumnya ditangani sebagai nilai `error`. `panic` menghentikan alur biasa pada goroutine. Ia disediakan untuk keadaan luar biasa dan jarang menjadi pilihan tepat bagi data masukan pengguna. [Penanganan error di Go](https://go.dev/blog/error-handling-and-go), [metode dan interface](https://go.dev/tour/methods/1).

## Memori, konkurensi, dan batas pemakaian

Saat fungsi menerima argumen, Go menyalin nilainya. Salinan slice masih dapat menunjuk elemen pada penyimpanan yang sama, sehingga mengganti elemen melalui salah satu slice bisa terlihat oleh slice lain. Pointer memberi akses ke nilai yang dirujuk. Pengumpul sampah Go mengelola pelepasan memori yang sudah tidak dapat dijangkau. Sumber daya seperti file dan koneksi tetap perlu ditutup dengan sengaja.

Goroutine adalah unit pekerjaan yang dijadwalkan runtime Go. Channel digunakan untuk mengirim nilai dan dapat dipakai untuk koordinasi. `context.Context` membawa informasi pembatalan, tenggat, dan nilai tertentu yang terkait dengan permintaan. Pada layanan web, pembatalan membantu menghentikan operasi yang masih menunggu ketika hasilnya sudah tidak dibutuhkan.

Agregasi stok pada lab berjalan dengan satu alur yang mudah ditelusuri. Jika suatu saat beberapa goroutine menulis map yang sama, tentukan siapa pemilik map atau gunakan sinkronisasi. Jangan menambah pekerjaan paralel sebelum mengetahui masalah yang ingin diselesaikan dan bagaimana mengukur hasilnya. [Model memori Go](https://go.dev/ref/mem), [paket context](https://pkg.go.dev/context).

## Membaca hasil tes dan mencari sumber masalah

Satu tes menjawab satu pertanyaan tentang kontrak. Tes agregasi memeriksa kunci berulang. Tes validasi memeriksa apakah ada error dan memastikan tidak ada hasil sebagian. Tes input kosong menunjukkan perilaku pada batas data. Dalam program nyata, tambahkan pemeriksaan yang sesuai dengan risikonya, misalnya nilai angka di luar batas yang didukung, pembacaan data rusak, atau respons jaringan yang terlambat.

Mulai dari pengamatan terkecil yang bisa diulang. Periksa folder serta versi toolchain saat perintah gagal menemukan modul. Periksa nama variabel dan tipe saat kompiler berhenti. Jika program berjalan dengan hasil salah, tulis nilai sebelum dan sesudah satu putaran, lalu gunakan satu tes untuk memastikan perubahan benar. [Paket testing](https://pkg.go.dev/testing).

## Kenali berkas dan alat

Buka [stok.go](stok.go) dan cari fungsi yang menerapkan aturan unit serta kode barang. Di [cmd/demo/main.go](cmd/demo/main.go), temukan data contoh, panggilan fungsi, lalu baris yang menentukan apakah hasil bisa dicetak. Periksa bagian mana yang perlu diubah ketika input berubah, dan bagian mana yang perlu diubah ketika aturan bisnis berubah.

Coba perintah berikut dari akar akademi.

~~~sh
go version
go -C 27-spesialisasi-tambahan/06-golang-dasar run ./cmd/demo
~~~

## Baca dan prediksi

Untuk tiga barang di program demo, isi jejak di bawah sebelum menjalankan. Tuliskan map setelah tiap putaran.

| Langkah | Data yang dibaca | Keadaan yang perlu kamu prediksi |
| --- | --- | --- |
| 1 | A membawa 2 unit | Apa nilai baru A? |
| 2 | B membawa 1 unit | Apa yang terjadi pada A dan B? |
| 3 | A membawa 3 unit | Apa perbedaan menambah dan mengganti nilai A? |

Ulangi jejak dengan unit pada barang ketiga bernilai negatif. Tunjukkan perbedaan isi map sebelum fungsi berhenti dan nilai yang akhirnya diterima oleh pemanggil.

## Praktik terbimbing dan debugging

1. Ganti unit barang ketiga pada salinan [program demo](cmd/demo/main.go) menjadi `4`. Prediksi totalnya, lalu jalankan lagi.
2. Ganti unit menjadi `-1`. Baca pesan dan temukan aturan di [fungsi Ringkas](stok.go) yang menolak data. Kembalikan input asal.
3. Buka [tes](stok_test.go). Baca satu kasus, jalankan tes, dan cocokkan nilai aktual dengan harapan. Jika Go tidak menemukan package, periksa folder modul, nama di `go.mod`, dan jalur import.

## Latihan mandiri dan bukti penguasaan

Di salinan sendiri, buat fungsi baru yang menghitung berapa kali tiap kode muncul. Satu barang dengan lima unit tetap menambah hitungan sebanyak satu. Sertakan input kosong, kode berulang, dan satu input tidak valid. Tulis prediksi dan lakukan pengujian sebelum menyimpan bukti.

~~~sh
go -C 27-spesialisasi-tambahan/06-golang-dasar test ./...
~~~

Selesai jika kamu bisa menelusuri perubahan map, menjelaskan kapan `err` terisi, dan menunjukkan satu tes yang memisahkan jumlah unit dari jumlah kemunculan.

**Langkah berikutnya** · [27.07 — Laravel PHP dengan Eloquent dan SQLite](../07-laravel-php/TEORI.md).
