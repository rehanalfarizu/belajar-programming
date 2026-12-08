# 03.07 — Ulangi pekerjaan dengan for

**Tujuan** · Lacak nilai penghitung dan penampung hasil, termasuk iterasi pertama dan terakhir.

**Prasyarat** · [03.06 — Pilih cabang berdasarkan kondisi](../06-kondisi/TEORI.md).

[Pembanding JavaScript](01-contoh-akumulator.js) · [Berkas diagnosis](02-debug-akumulator.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

Loop adalah instruksi pengulangan. Pada `for (let day = 1; day <= 3; day = day + 1)`, bagian awal menetapkan penghitung satu kali, bagian kedua diuji sebelum badan loop, dan bagian ketiga dijalankan setelah badan. Satu putaran disebut iterasi.

Dua titik koma di dalam tanda kurung `for` memisahkan tiga bagian kepala loop. Kurung kurawal membatasi badan yang diulang. Gunakan tabel untuk menempatkan perubahan penghitung setelah pekerjaan dalam blok selesai. Jika kondisi salah sejak awal, badan tidak dijalankan. Akumulator adalah variabel yang mengumpulkan hasil dari tiap iterasi.

Bayangkan menghitung jarak beberapa perjalanan. Penghitung menunjukkan perjalanan keberapa yang sedang diproses. Akumulator menyimpan jarak total. Pisahkan keduanya supaya jejak bisa diperiksa.

## Jaga jumlah putaran dan nilai yang terkumpul

Untuk perjalanan dengan jarak tetap, setelah dua putaran akumulator harus memuat total dua jarak. Itu adalah invarian sederhana, yaitu pernyataan yang tetap benar pada titik tertentu setiap putaran. Sebelum putaran pertama, total 0 mewakili nol perjalanan. Setelah penambahan, penghitung dan total menggambarkan jumlah perjalanan yang sudah selesai.

Dua cara memberi nomor dapat dipakai. Dari 1 sampai 4, badan berjalan pada 1, 2, 3, 4. Dari 0 sampai kurang dari 4, badan berjalan pada 0, 1, 2, 3. Keduanya empat putaran. Menggabungkan titik awal 0 dengan batas `<= 4` menambah satu putaran. Catat kondisi gagal pertama untuk memeriksa mana yang sesuai.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/07-perulangan-for` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/07-perulangan-for/percobaan-saya.js`.

1. Tiga hari masing-masing menambah dua barang. Ketik `let total = 0;` dan cetak nilai awal untuk membuktikan akumulator mulai di nol.
2. Sebelum perintah cetak, ketik `for (let day = 1; day <= 3; day = day + 1) {` dan tutup blok dengan `}`. Di dalam blok ketik `total = total + 2;`. Dua titik koma di kurung memisahkan inisialisasi, syarat, dan pembaruan penghitung.
3. Isi jejak nilai total 0, 2, 4, 6. Saat `day` menjadi 4, syarat gagal dan `console.log(total)` akhirnya berjalan. Prediksi hasil jika batasnya 0. Jalankan untuk memeriksa.

## Baca kode dan prediksi

| Iterasi | `day` saat diuji | Kondisi | `total` sesudah badan |
| --- | --- | --- | --- |
| 1 | 1 | benar | 2 |
| 2 | 2 | benar | 4 |
| 3 | 3 | benar | 6 |
| Berhenti | 4 | salah | 6 |

Berapa baris dicetak? Prediksi total jika batas pengulangan diganti dua. Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 03-javascript-dasar/07-perulangan-for/01-contoh-akumulator.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
6
```

</details>

## Praktik terbimbing

Buat breakpoint pada baris penambahan total dengan mengklik margin kiri nomor baris. Buka **Run and Debug**, pilih **Debug file JavaScript yang aktif**, lalu mulai. Lihat `day` dan `total` di Variables sebelum dan sesudah **Step Over**. Hentikan sesi setelah putaran terakhir.

## Latihan mandiri

Sebuah kurir melakukan 4 perjalanan, masing-masing sejauh 3 km. Buat `mandiri-saya.js` yang memakai loop `for` dan menampilkan satu total. Uji 4, 1, dan 0 perjalanan. Catat nilai penghitung saat syarat gagal. Jelaskan bukti bahwa 0 perjalanan tidak masuk badan loop.

Jalankan `node 03-javascript-dasar/07-perulangan-for/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

### Cek keluaran dari berkasmu

Empat perjalanan masing-masing 3 km harus mencetak `12` satu kali. Hitung 1 dan 0 perjalanan secara manual. Jelaskan apakah cetak berada di dalam atau setelah loop.

Dari akar akademi, jalankan pemeriksaan terhadap `mandiri-saya.js` yang kamu buat.

~~~sh
node 03-javascript-dasar/uji-latihan.mjs 03.07
~~~

## Debugging

Jalankan `node 03-javascript-dasar/07-perulangan-for/02-debug-akumulator.js` untuk mengamati gejala awal. Kode bug berhenti satu perjalanan terlalu awal. Bandingkan nilai penghitung terakhir dengan jumlah perjalanan. Perbaiki dan validasi dengan empat lalu satu perjalanan. Jika debugger membuka file yang salah, aktifkan tab 02-debug-akumulator.js sebelum memulai.

## Periksa pemahaman

**Tantangan** · Tulis ulang loop dari penghitung nol. Prediksi kondisi yang diperlukan untuk jumlah iterasi sama.

**Refleksi** · Bisakah kamu tunjukkan satu catatan jejak yang membuktikan tidak ada perjalanan yang terlewat?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Uji dengan satu perjalanan, catat perubahan penghitung, kemudian naikkan menjadi dua. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Jarak satu perjalanan adalah `3` kilometer. Hitung total dari `4` perjalanan menggunakan `for` dan akumulator. Input tetap positif. Cetak hanya total. Ubah sementara jumlah menjadi nol untuk memeriksa kasus kosong, lalu pulihkan empat. Jalankan `node 03-javascript-dasar/07-perulangan-for/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/07-perulangan-for/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [03.08 — Hentikan loop pada kondisi yang tepat](../08-perulangan-while/TEORI.md).

**Rujukan** · [R14](../../.internal/research/REFERENSI.md#r14), [R15](../../.internal/research/REFERENSI.md#r15).
