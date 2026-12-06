# Goravel dari handler Go sampai tes permintaan HTTP

Pada latihan Go dasar, fungsi menerima data dan mengembalikan hasil. Dalam latihan ini, router memilih fungsi berdasarkan metode dan alamat HTTP. Kamu akan membuat `GET /api/ping` dengan hasil `200` dan badan JSON `{"status":"siap"}`.

## 1. Jalankan contoh awal pada salinan

Selesaikan [tutorial Go dari berkas kosong](../06-golang-dasar/TUTORIAL.md) dahulu. Periksa `go version`. Goravel pada lab ini memakai Go 1.25 atau lebih baru. Jalankan blok berikut dari terminal VS Code. Sesuaikan lokasi `lab` dengan lokasi akademimu dan pilih folder baru jika nama folder latihan sudah ada.

~~~sh
lab="$HOME/Documents/belajar-programming/27-spesialisasi-tambahan/08-goravel"
mkdir -p "$HOME/latihan-akademi/27" &&
mkdir "$HOME/latihan-akademi/27/08-goravel" &&
cd "$HOME/latihan-akademi/27/08-goravel" &&
cp "$lab"/{go.mod,go.sum,main.go,main_test.go} . &&
go test -v ./...
~~~

`go.mod` menentukan versi paket yang dipakai. `go.sum` mencatat checksum, yaitu nilai untuk memeriksa isi paket yang diunduh. Jalankan tes sampai dua kasus awal lulus. Metode GET dan alamat `/api/status/booking` adalah bagian permintaan. `200` adalah kode respons. Nilai `siap` ada di badan respons.

## 2. Ketik satu handler

Buka `main.go` dari salinan. Ketik fungsi ini setelah fungsi `status`, sebelum `boot`. Simpan dengan **⌘S**.

~~~go
func ping(ctx ghttp.Context) ghttp.Response {
	return ctx.Response().Json(http.StatusOK, map[string]string{"status": "siap"})
}
~~~

- `ctx` adalah nama parameter. `ghttp.Context` adalah tipe dari Goravel, yang memberi akses ke permintaan dan alat pembentuk respons. Di bagian `import`, nama lokal `ghttp` menunjuk paket kontrak HTTP Goravel.
- `ghttp.Response` adalah tipe keluaran yang diterima router. `ctx.Response()` mengambil pembentuk respons, lalu `.Json(...)` membuat respons dengan kode dan badan yang kamu berikan.
- `http.StatusOK` bernilai `200`. Di sini `http` menunjuk paket bawaan Go `net/http`. Periksa baris impor untuk mengetahui asal `http` dan `ghttp`.
- `map[string]string` berarti kunci dan nilai bertipe teks. Goravel mengubah map itu menjadi objek JSON.

Jalankan `go test -v ./...` sekali lagi. Tes awal masih lulus karena rute lama tetap ada. Prediksi apakah `ping` sudah dapat dipanggil melalui HTTP. Fungsi itu baru tersedia sebagai kode Go. Router masih butuh hubungan antara alamat dan nama fungsi.

## 3. Tambahkan tes sebelum mendaftarkan rute

Buka `main_test.go`. Di daftar `kasus` dalam `TestStatus`, ketik entri berikut setelah kasus yang sudah ada.

~~~go
		{"/api/ping", http.StatusOK, "status", "siap"},
~~~

Entri itu memasangkan alamat, kode yang diharapkan, kunci JSON, dan nilainya. `httptest.NewRequest` membuat permintaan di dalam proses tes. `httptest.NewRecorder` menangkap respons. `handler.ServeHTTP(w, r)` mengirim permintaan ke router dan menulis hasil ke perekam, sehingga tes bisa memeriksa `w.Code` dan `w.Body` tanpa membuka port.

Prediksi hasil kasus baru, simpan, lalu jalankan `go test -v ./...`. Kasus `/api/ping` gagal karena router menghasilkan `404` sementara tes mengharapkan `200`.

## 4. Hubungkan alamat ke fungsi dan cek ulang

Kembali ke `main.go`. Ketik baris berikut di dalam fungsi anonim yang diserahkan ke `WithRouting`, tepat setelah rute `/api/status/{layanan}`.

~~~go
			foundation.App.MakeRoute().Get("/api/ping", ping)
~~~

`WithRouting` menerima fungsi yang mendaftarkan rute saat aplikasi dibangun. `MakeRoute()` mengambil router yang sudah dipasang oleh *service provider*. Provider adalah bagian yang mendaftarkan layanan yang diperlukan aplikasi. `Get` mencocokkan metode GET dan alamat lengkap. Argumen `ping` berarti berikan fungsinya agar router bisa memanggilnya nanti. Tanda kurung `ping()` akan berarti panggil fungsi saat itu juga.

Simpan, lalu jalankan `go test -v ./...`. Kasus `/api/ping` sekarang harus lulus. Sebagai percobaan, ubah respons handler dari `"siap"` ke `"menunggu"`. Prediksi apakah kegagalan terjadi saat memeriksa kode HTTP atau nilai JSON. Jalankan tes dan lihat pesan `status = "menunggu", mengharapkan "siap"`. Pulihkan nilai awal dan uji ulang.

Jika kode HTTP `404` muncul, cocokkan metode, alamat lengkap, dan posisi pendaftaran. Jika tes melaporkan format JSON salah, periksa kode respons terlebih dahulu, lalu metode pembentuk respons. Jika proses lokal melaporkan alamat sedang dipakai, hentikan proses lab yang masih berjalan atau gunakan langkah tes di atas.

## 5. Pindahkan pemahamanmu ke kasus baru

Tambahkan `GET /api/status/katalog` melalui handler parameter yang sudah ada di salinan. Tetapkan bentuk JSON sukses, periksa nama yang belum terdaftar, dan uji alamat dengan awalan yang salah. Tunjukkan dua tempat keputusan di kode, yaitu router saat memilih handler dan handler saat memeriksa nama layanan. Simpan hasil tes gagal dan hasil setelah perbaikan.

[Kembali ke sesi Goravel untuk mencoba server dari terminal](TEORI.md#praktik-terbimbing).
