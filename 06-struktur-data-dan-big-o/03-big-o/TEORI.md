# 06.03 — Jelaskan pertumbuhan waktu dan memori

**Tujuan** · Hitung operasi, perkirakan pertumbuhan, lalu cocokkan dengan benchmark tanpa menarik kesimpulan dari satu angka.

**Prasyarat** · [06.02 — Pilih struktur data menurut operasinya](../02-map-dan-set/TEORI.md).

[Contoh](contoh.mjs) · [Kode awal](latihan.mjs) · [Tes](uji.test.mjs) · [Berkas debugging](debug.mjs)

## Pahami cara kerjanya

Big O menyatakan batas atas pertumbuhan ketika ukuran input `n` membesar. Tentukan ukuran yang dimaksud, operasi yang dihitung, dan kasus. Pada pencarian linear, `n` adalah jumlah elemen. Target di indeks pertama membuat satu pemeriksaan. Target absen membuat `n` pemeriksaan. Mengetahui kasus rata-rata membutuhkan asumsi distribusi input. Jika target pasti ada dengan peluang sama di semua posisi, ekspektasinya `(n + 1) / 2`. Pada analisis amortisasi, total biaya sepanjang rangkaian operasi dibagi ke operasi dalam rangkaian itu, misalnya model array dinamis yang sesekali menyalin isi ketika kapasitas bertambah. Analisis tersebut tidak membutuhkan peluang input.

Big Omega `Ω` menyatakan batas bawah pertumbuhan. Big Theta `Θ` menyatakan bahwa batas atas dan bawah tumbuh pada orde yang sama. Tentukan kasus sebelum memberi notasi. Pada pencarian linear dengan target absen, jumlah pemeriksaan tepat `n`, sehingga kasus ini `Θ(n)`. Pada target di indeks pertama untuk input tak kosong, hitungannya satu, yaitu `Θ(1)`. `O(n²)` juga batas atas untuk `n`, tetapi batas itu longgar. Omega dan kasus terbaik menjawab dua pertanyaan berbeda. Omega memberi batas bawah bagi fungsi biaya yang sudah kamu pilih, dan fungsi itu dapat mewakili kasus terburuk.

| Batas | Contoh pertumbuhan |
| --- | --- |
| `O(1)` | Membaca satu elemen array dengan indeks valid |
| `O(log n)` | Membagi dua rentang dalam pencarian biner |
| `O(n)` | Memindai seluruh daftar |
| `O(n log n)` | Merge sort standar dengan pekerjaan linear pada tiap tingkat |
| `O(n²)` | Memeriksa semua pasangan |
| `O(2ⁿ)` | Mengunjungi semua pilihan bagian dari n item, biaya mencetak isi dihitung terpisah |
| `O(n!)` | Mengunjungi semua permutasi, biaya membentuk atau menyalin permutasi dihitung terpisah |

Space complexity mengukur pertumbuhan memori. Nyatakan apakah input dan output ikut dihitung. Kedua pencarian iteratif 06.01 memakai sejumlah tetap variabel tambahan. Benchmark mengukur satu implementasi pada kondisi nyata. Mesin JavaScript, beban mesin, alokasi memori, dan pemanasan runtime bisa mengubah waktu walau kelas pertumbuhannya sama. Kata “profiling” merujuk pada pengamatan lokasi waktu atau memori dihabiskan.

## Tutorial kecil — Hitung langkah sebelum mengukur waktu

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/03-big-o`. Jalankan `node 06-struktur-data-dan-big-o/03-big-o/percobaan-saya.mjs` dari akar akademi setiap kali memeriksa satu perubahan.

Buat `let probes = 0`, lalu tambah satu pada setiap putaran loop yang membaca sebuah item. Untuk ukuran 4 dan 8, prediksi hitungan pencarian saat target pertama dan target absen. Jalankan dan catat hasil. Tambahkan loop kedua di dalam loop pertama pada salinan, lalu prediksi 16 dan 64 untuk pasangan penuh.

Dengan target absen, satu loop selalu melakukan `n` pembacaan, sehingga batas atas dan bawah pertumbuhannya sama-sama linear pada kasus itu, yaitu `Theta(n)`. Jika target muncul pertama, jumlah pembacaannya tetap, `Theta(1)`. Gunakan `O` untuk batas atas dan `Omega` untuk batas bawah kasus yang kamu nyatakan. Ubah loop kedua agar dimulai setelah indeks pertama. Hitung mengapa jumlah kurang dari `n²` tetapi kelas pertumbuhannya tetap kuadrat. Jangan gunakan satu waktu wall-clock untuk menyimpulkan kelas tersebut.

## Baca kode dan prediksi

| `n` contoh | Pasangan yang diperiksa | Rumus |
| --- | --- | --- |
| 0 | 0 | 0 |
| 1 | 0 | 0 |
| 3 | 3 | 3 × 2 ÷ 2 |
| 6 | 15 | 6 × 5 ÷ 2 |

Lacak tiga indeks saat n=4, tulis daftar pasangan yang dikunjungi dan prediksi hitungan. Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 06-struktur-data-dan-big-o/03-big-o/contoh.mjs
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
3
```

</details>

## Tutorial kecil — Hitung biaya satu rangkaian operasi

Pada model array dinamis, kapasitas awal 1 dan berlipat dua ketika penuh. Penambahan biasa membayar satu operasi tulis. Penambahan saat penuh membayar penyalinan semua entri lama ditambah satu operasi tulis. Untuk lima penambahan, tulis hasil prediksimu. Simpan simulasi sebagai `amortisasi-saya.mjs` di folder sesi.

```js
let capacity = 1;
let total = 0;
for (let length = 0; length < 5; length += 1) {
  let operations = 1;
  if (length === capacity) {
    operations += length;
    capacity *= 2;
  }
  total += operations;
  console.log(length + 1, operations, total);
}
```

Jalankan `node 06-struktur-data-dan-big-o/03-big-o/amortisasi-saya.mjs`. Tiga kolom menunjukkan nomor penambahan, biaya langkah itu, dan biaya kumulatif. Urutan biaya per langkah adalah 1, 2, 3, 1, 5. Totalnya 12. Penambahan kelima berbiaya 5 sementara rata-rata biaya sepanjang rangkaian ini 12 ÷ 5. Untuk `n` penambahan, salinan terjadi pada ukuran 1, 2, 4, 8, dan seterusnya yang jumlahnya kurang dari `2n`. Dengan `n` penulisan, total kurang dari `3n`. Maka biaya amortisasi per penambahan berada di `Θ(1)` meskipun satu langkah tertentu berbiaya linear terhadap panjang saat penyalinan.

Ubah batas putaran menjadi 16 dan 17 dan bandingkan biaya langkah terakhir serta total. Lalu ubah pertumbuhan kapasitas menjadi bertambah satu slot setiap penuh. Prediksi urutan biaya untuk lima penambahan dan jelaskan mengapa jumlahnya menjadi kuadrat ketika input membesar. Model memisahkan hitungan operasi dari waktu mesin. Uji kinerja implementasi nyata dengan dataset dan baseline jika keputusan produk bergantung padanya.

## Praktik terbimbing

Jalankan [benchmark](ukur.mjs) dengan `node 06-struktur-data-dan-big-o/03-big-o/ukur.mjs`. Catat ukuran, jumlah pemeriksaan, median waktu per pencarian, dan sampel heap. Ulangi. Jalankan dengan `node --cpu-prof 06-struktur-data-dan-big-o/03-big-o/ukur.mjs` lalu buka profil `.cpuprofile` di VS Code. Cari nama fungsi yang sering muncul pada sampel CPU. Heap adalah wilayah penyimpanan nilai dinamis. Sampel heap mencakup dataset dan runtime. Untuk menaksir memori tambahan algoritma, hitung penyimpanan tambahan yang dibutuhkan oleh algoritma saat ukuran input berubah.

## Latihan mandiri

Implementasikan `countUniquePairs(size)` untuk ukuran integer `0` sampai `1000`. Pakai dua loop yang setiap kali memeriksa pasangan indeks berbeda satu kali. Kembalikan hitungan. Untuk `4` hasilnya `6`. Setelah tes lulus, jelaskan mengapa formula langsung bisa menjawab hitungan, tetapi kehilangan kemampuan melihat setiap pasangan. Jalankan `node 06-struktur-data-dan-big-o/03-big-o/latihan.mjs`, lalu tes di bawah.

```sh
node --test 06-struktur-data-dan-big-o/03-big-o/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

## Debugging

Jalankan `node 06-struktur-data-dan-big-o/03-big-o/debug.mjs` untuk mengamati gejala awal. Kode bug menghitung pasangan berurutan dan menghitung pasangan dengan dirinya sendiri. Tulis tabel untuk `n = 2`. Perbaiki batas dan periksa `0`, `1`, serta `4`. Jika pengukuran biner tampak melonjak, cek jumlah operasi, pemanasan, dan latar beban mesin.

## Periksa pemahaman

**Tantangan** · Pada model array dengan kapasitas 1, tulis biaya lima penambahan bila kapasitas berlipat dua saat penuh. Hitung satu operasi untuk menulis entri baru dan satu operasi untuk setiap entri lama yang disalin. Bandingkan biaya satu langkah pemekaran dengan biaya total dibagi lima. Cocokkan alasanmu dengan pengukuran pertumbuhan input, yang menjawab pertanyaan berbeda.

**Refleksi** · Apa bukti tambahan yang diperlukan sebelum mengganti algoritma dalam aplikasi dengan workload berbeda?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan lulus tes, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Gambar segitiga pasangan. Untuk setiap indeks kiri, hitung jumlah indeks di sebelah kanannya. Jelaskan mengapa tumbuh kuadratik. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

**Langkah berikutnya** · [Mini Project — Cari kode rak](04-mini-project-pencarian.md).

**Rujukan** · [R10](../../.internal/research/REFERENSI.md#r10), [R21](../../.internal/research/REFERENSI.md#r21), [R22](../../.internal/research/REFERENSI.md#r22), [R23](../../.internal/research/REFERENSI.md#r23).
