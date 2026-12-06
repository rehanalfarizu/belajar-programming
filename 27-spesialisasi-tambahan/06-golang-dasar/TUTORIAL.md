# Go dari berkas kosong sampai tes pertama

Kamu akan membuat program yang membaca daftar barang dan menjumlahkan unit berdasarkan kode. Contoh data berisi A sebanyak 2 unit, B sebanyak 1 unit, lalu A sebanyak 3 unit lagi. Sebelum membuat daftar itu, pastikan kamu bisa menjalankan satu berkas Go dan menjelaskan hasilnya.

## 1. Jalankan program pertama

Buka terminal di VS Code. Jalankan `go version` untuk memeriksa bahwa terminal menemukan Go. Sesi ini memakai Go 1.22 atau lebih baru. Jika terminal menampilkan `command not found: go`, selesaikan instalasi dahulu. [Panduan instalasi Go](https://go.dev/doc/install).

Buat folder latihan pribadi. Jika folder kegiatan sudah ada, pilih nama folder baru dan pakai nama itu sampai akhir.

~~~sh
mkdir -p "$HOME/latihan-akademi/27" &&
mkdir "$HOME/latihan-akademi/27/06-go-stok" &&
cd "$HOME/latihan-akademi/27/06-go-stok" &&
go mod init example.com/latihan/stok &&
pwd
~~~

`go mod init` menghasilkan `go.mod`. Berkas ini mencatat nama modul, yaitu nama kumpulan kode Go pada folder kerja. Di VS Code tekan **⌘N**, ketik program di bawah, lalu tekan **⌘S** dan simpan sebagai `main.go` di folder yang ditunjukkan `pwd`.

~~~go
package main

import "fmt"

func main() {
	kode := "A"
	unit := 2
	fmt.Println(kode, unit)
}
~~~

| Potongan | Cara membacanya |
| --- | --- |
| `package main` | Berkas ini bagian dari program yang bisa dijalankan. |
| `import "fmt"` | Pakai paket bawaan Go untuk menampilkan teks dan angka. |
| `func main()` | Saat program mulai, Go menjalankan isi fungsi ini. Kurung kurawal membatasi isinya. |
| `kode := "A"` | Buat variabel baru bernama `kode`. Go menentukan tipenya sebagai `string` karena nilainya teks. |
| `unit := 2` | Buat variabel bernilai angka bulat. Go menentukan tipenya sebagai `int`. |
| `fmt.Println(kode, unit)` | Kirim dua nilai ke `Println`. Hasilnya satu baris dengan spasi di antara kedua nilai. |

Prediksi apa yang tampil dan urutannya. Dari folder latihan, jalankan `go run .`. Titik berarti folder saat ini. Hasilnya `A 2`. Ubah angka `2` menjadi `4`, simpan, lalu cek prediksi kedua.

## 2. Tolak jumlah unit yang salah

Di `main.go`, sisipkan potongan ini **sebelum** `fmt.Println(kode, unit)`.

~~~go
	if unit < 0 {
		fmt.Println("Unit harus nol atau lebih")
		return
	}
~~~

`unit < 0` menghasilkan nilai benar atau salah. `if` menjalankan blok saat hasilnya benar. `return` mengakhiri fungsi `main` saat itu juga.

Coba `unit` bernilai `-1`, lalu `0`. Sebelum tiap percobaan, tunjuk baris mana yang berjalan. Hasil `-1` adalah pesan penolakan saja. Untuk `0`, kondisi salah sehingga hasilnya `A 0`. Pulihkan `unit` menjadi `2` setelah mencoba keduanya.

## 3. Ikuti satu perulangan atas daftar barang

Ganti isi `main.go` dengan tahap ini. Baca tipe `Barang` dahulu, lalu ikuti data yang dikirim ke `ringkas`.

~~~go
package main

import "fmt"

type Barang struct {
	Kode string
	Unit int
}

func ringkas(daftar []Barang) (map[string]int, error) {
	total := make(map[string]int)

	for _, barang := range daftar {
		if barang.Unit < 0 {
			return nil, fmt.Errorf("unit negatif untuk %s", barang.Kode)
		}
		total[barang.Kode] += barang.Unit
	}

	return total, nil
}

func main() {
	daftar := []Barang{
		{Kode: "A", Unit: 2},
		{Kode: "B", Unit: 1},
		{Kode: "A", Unit: 3},
	}
	total, err := ringkas(daftar)
	if err != nil {
		fmt.Println(err)
		return
	}

	fmt.Printf("A = %d, B = %d\n", total["A"], total["B"])
}
~~~

- `struct` menggabungkan nilai yang mewakili satu barang. `barang.Unit` membaca field `Unit` pada barang saat ini.
- `[]Barang` adalah *slice*, yaitu daftar nilai bertipe `Barang`. `range` memberi indeks dan nilai tiap putaran. `_` membuang indeks karena yang dipakai hanya nilai.
- `map[string]int` menyimpan jumlah `int` berdasarkan kunci `string`. `make` membuat map yang bisa diisi. Membaca kunci yang belum ada menghasilkan `0` untuk jenis nilai ini. `+=` menambahkan jumlah pada kunci yang sama.
- `(map[string]int, error)` memberi fungsi dua keluaran. `nil` pada posisi error berarti berhasil. Pada masukan negatif, map yang dikembalikan bernilai `nil` karena fungsi berhenti dengan error. `!=` dibaca “tidak sama dengan”.
- `%s` menerima teks kode barang. `%d` menerima angka bulat. `\n` adalah tanda pindah baris dalam string.

Sebelum menjalankan, buat jejak berikut di catatanmu dan isi titik kosong. Tulis alasannya setiap kali kunci baru muncul atau kunci lama berubah.

| Putaran | Barang | A setelah putaran | B setelah putaran |
| --- | --- | --- | --- |
| 1 | A, 2 | … | belum ada |
| 2 | B, 1 | … | … |
| 3 | A, 3 | … | … |

Simpan, lalu jalankan `go run .`. Hasilnya `A = 5, B = 1`. Ubah barang ketiga menjadi `{Kode: "A", Unit: -3}`, prediksi apakah putaran itu dilanjutkan, lalu jalankan lagi. Hasilnya `unit negatif untuk A`. Pulihkan masukan asal.

## 4. Tulis tes yang bisa membuktikan kesalahan

Buat dan simpan `main_test.go` di sebelah `main.go`. Go mencari berkas berakhiran `_test.go` saat `go test` berjalan.

~~~go
package main

import "testing"

func TestRingkasMenjumlahkanKodeYangSama(t *testing.T) {
	total, err := ringkas([]Barang{{Kode: "A", Unit: 2}, {Kode: "A", Unit: 3}})
	if err != nil {
		t.Fatal(err)
	}
	if total["A"] != 5 {
		t.Fatalf("total A = %d, ingin 5", total["A"])
	}
}
~~~

`*testing.T` adalah pointer ke objek tes yang Go berikan. Gunakan `t` untuk mencatat hasil. `t.Fatal` menghentikan kasus saat hasil fungsi tidak dapat dipakai. `t.Fatalf` juga menghentikan kasus dan menyisipkan nilai aktual ke pesan. Jalankan `go test -v` dan cari `PASS`.

Sekarang ubah `+=` menjadi `=` pada baris pengisian map. Prediksi apakah A berisi 2, 3, atau 5. Jalankan `go test -v`. Pesan `total A = 3, ingin 5` menunjukkan jumlah putaran sebelumnya ditimpa. Pulihkan `+=`, lalu jalankan tes kembali.

| Gejala | Pemeriksaan pertama |
| --- | --- |
| `go.mod file not found` | Jalankan `pwd` dan `ls`. Pastikan `go.mod` serta `main.go` ada di situ. |
| `declared and not used` | Baca nama yang disebut. Cocokkan deklarasi dan pemakaian variabel. |
| Hasil `go run .` sama setelah mengedit | Simpan dengan **⌘S** dan cocokkan nama serta folder berkas di VS Code. |

## 5. Buktikan dengan masalah baru

Di folder latihan, buat fungsi lain untuk menghitung **kemunculan** per kode. Satu baris A dengan lima unit menambah hitungan A sebesar satu. Dua baris B dengan masing-masing nol unit menambah hitungan B sebesar dua. Putuskan secara tertulis penanganan unit negatif dan input kosong, lalu uji keduanya. Simpan tiga bukti, yaitu jejak manual, satu tes yang sempat gagal, dan hasil tes setelah perbaikan.

Setelah kamu bisa menjelaskan perubahan nilainya, baca bagaimana implementasi acuan memisahkan paket data dan perintah terminal. [Kembali ke sesi Go dasar](TEORI.md).
