# 03.09 — Pisahkan hitungan ke dalam fungsi

**Tujuan** · Bedakan parameter, argumen, return, scope, dan console.log.

**Prasyarat** · [03.08 — Hentikan loop pada kondisi yang tepat](../08-perulangan-while/TEORI.md).

[Pembanding JavaScript](01-contoh-fungsi.js) · [Berkas diagnosis](02-debug-fungsi.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

Fungsi menyimpan satu pekerjaan bernama. Parameter adalah nama input dalam definisi. Argumen adalah nilai yang dikirim pada pemanggilan. Ketika dipanggil, instruksi fungsi berjalan dengan ikatan parameter untuk panggilan itu. `return` mengakhiri panggilan dan memberikan satu nilai kepada kode pemanggil. Tanpa `return` dengan nilai, fungsi memberi `undefined`. Scope adalah wilayah kode tempat nama bisa dipakai. Parameter terlihat di dalam fungsi.

Dalam deklarasi `function calculateTotal(unitPrice, quantity)`, koma memisahkan parameter. Pada pemanggilan, koma memisahkan argumen sesuai urutan. Isi di dalam kurung kurawal adalah badan fungsi. Mengubah teks di terminal merupakan efek samping, sedangkan `return` menyediakan nilai bagi pemanggil.

Bayangkan timbangan yang menerima barang lalu mengembalikan hasil ukur. Menampilkan angka pada layar dan memberikan angka kepada perhitungan berikutnya adalah dua kegiatan. Pemanggil dapat memakai hasil `return` untuk operasi lain. `console.log` hanya dipakai di luar fungsi ketika hasil perlu terlihat. Starter memakai `export` supaya berkas tes bisa memanggil fungsi. Pertahankan deklarasinya. Menjalankan starter sendiri memeriksa bahwa berkas dapat dibaca dan wajar jika terminal tidak mencetak apa pun.

## Telusuri perpindahan nilai ke dan dari fungsi

Saat pemanggil memberi lebar 3 dan tinggi 5, parameter pertama terikat pada 3 dan parameter kedua pada 5 untuk panggilan itu. Perkalian menghasilkan 15. `return` mengakhiri pekerjaan tersebut, lalu pemanggil bisa menyimpan nilainya, menghitung lagi, atau mencetaknya. Dengan jenis fungsi ini, panggilan berikutnya memiliki pasangan nilai baru.

Pikirkan tes yang memerlukan hasil perhitungan tanpa tampilan. Jika fungsi hanya mencetak, pemanggil tidak memperoleh angka yang dibutuhkan. Jika fungsi mengembalikan angka, pengguna terminal tetap dapat melihat hasil melalui panggilan cetak di luar fungsi. Pemisahan ini berguna ketika perhitungan akan dipakai lagi, dan satu ekspresi langsung cukup jika pekerjaan hanya muncul sekali.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/09-fungsi` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/09-fungsi/percobaan-saya.js`.

1. Hitung harga untuk jumlah berbeda. Ketik `function calculateTotal(unitPrice, quantity) { return unitPrice * quantity; }`. Kata `function` memperkenalkan nama operasi. Nama di dalam kurung adalah parameter. Koma memisahkan dua parameter. `return` mengembalikan hasil kepada pemanggil dan menutup eksekusi fungsi.
2. Simpan dan jalankan definisi itu saja. Prediksi mengapa belum ada tampilan. Tambah `console.log(calculateTotal(1500, 2));`. Telusuri bagaimana angka dari pemanggilan masuk ke parameter dan keluar sebagai hasil 3.000.
3. Tambah pemanggilan dengan jumlah `0`. Prediksi, uji, dan coba ganti sementara `return ...` dengan `console.log(...)` pada salinan. Amati apa yang diterima pemanggil ketika fungsi selesai tanpa `return`.

## Baca kode dan prediksi

| Langkah | `unitPrice` | `quantity` | Nilai kembali |
| --- | --- | --- | --- |
| Panggilan pertama | 1500 | 2 | 3000 |
| Kembali ke pemanggil | Di luar scope | Di luar scope | Dicetak |
| Panggilan kedua | 1500 | 0 | 0 |

Prediksi output keduanya. Apa yang akan didapat pemanggil jika fungsi mengganti return dengan console.log? Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 03-javascript-dasar/09-fungsi/01-contoh-fungsi.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
3000
0
```

</details>

## Praktik terbimbing

Buat breakpoint pada baris return dan lihat **Call Stack**, yaitu susunan pemanggilan yang masih aktif. Gunakan **Step Into** dari panggilan. Ubah kuantitas menjadi satu, cocokkan hasil, lalu kembalikan contoh.

## Latihan mandiri

Panitia membutuhkan fungsi `calculateArea(width, height)` untuk ukuran panjang dan lebar nonnegatif. Di `mandiri-saya.js`, kembalikan hasil sebagai angka dan tampilkan dari pemanggil. Uji `(3, 5)` dengan hasil 15, `(0, 5)` dengan hasil 0, dan `(2, 2)` dengan hasil 4. Tunjukkan perbedaan antara nilai yang dikembalikan dan tampilan.

Jalankan `node 03-javascript-dasar/09-fungsi/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

### Cek keluaran dari berkasmu

Panggil fungsi dengan pasangan `(3, 5)`, `(0, 5)`, dan `(2, 2)`. Cetak hasil dari pemanggil pada tiga baris `15`, `0`, dan `4`. Tes memeriksa keluaran. Tunjukkan sendiri di bagian mana `return` menyediakan nilai angka bagi pemanggil.

Dari akar akademi, jalankan pemeriksaan terhadap `mandiri-saya.js` yang kamu buat.

~~~sh
node 03-javascript-dasar/uji-latihan.mjs 03.09
~~~

## Debugging

Jalankan `node 03-javascript-dasar/09-fungsi/02-debug-fungsi.js` untuk mengamati gejala awal. Program mencetak luas lalu mencetak `undefined`. Periksa apa yang diterima pemanggil. Ubah badan fungsi agar satu nilai kembali dan panggilan dapat digunakan dalam operasi lanjutan. Jika tes melaporkan export hilang, periksa nama dan kata kunci di starter.

## Periksa pemahaman

**Tantangan** · Panggil fungsi luas dua kali untuk dua ruangan. Jumlahkan nilai yang dikembalikan tanpa menghitung luas ulang.

**Refleksi** · Apa keuntungan menguji fungsi yang mengembalikan nilai secara langsung?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Tandai parameter dalam definisi dan lingkari argumen di setiap pemanggilan. Isi tabel untuk satu panggilan. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Implementasikan `calculateArea(width, height)` yang mengembalikan luas persegi panjang. Input dua number nonnegatif. Pertahankan nama fungsi dan letakkan perhitungan di dalamnya. `calculateArea(3, 5)` mengembalikan `15` dan salah satu sisi nol memberi `0`. Jalankan `node 03-javascript-dasar/09-fungsi/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/09-fungsi/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [03.10 — Proses daftar dengan array](../10-array/TEORI.md).

**Rujukan** · [R16](../../.internal/research/REFERENSI.md#r16), [R07](../../.internal/research/REFERENSI.md#r07), [R15](../../.internal/research/REFERENSI.md#r15), [R06](../../.internal/research/REFERENSI.md#r06).
