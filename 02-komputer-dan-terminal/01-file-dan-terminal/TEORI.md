# 02.01 — Temukan dan jalankan berkas

**Tujuan** · Turunkan dua alamat relatif untuk satu berkas dan buktikan keduanya bisa dipakai.

**Prasyarat** · Kamu bisa membuat `.js`, menyimpan, dan menjalankannya setelah [Modul 01](../../01-orientasi/05-final-project.md).

## Mengapa perintah yang sama dapat mencari berkas berbeda?

Masalahnya adalah menemukan berkas saat posisi terminal berubah. *File system* menyimpan berkas dan folder dalam suatu hierarki. *Path* atau alamat absolut dimulai dari `/` pada macOS. Path relatif dimulai dari folder kerja shell. `/` di tengah path memisahkan komponen. `.` berarti folder saat ini dan `..` berarti satu tingkat ke induk.

Ketika kamu memasukkan `node path-ke-berkas.js`, shell memisahkan nama program dari argumennya. Setelah dimulai, Node memakai folder kerja proses sebagai titik awal jika alamat berkas relatif. Mengklik tab editor mengubah berkas yang sedang kamu lihat. Folder kerja terminal berubah saat shell menjalankan `cd` atau saat kamu membuka terminal dengan lokasi awal berbeda. Periksa titik awal melalui `pwd` sebelum menebak nama file.

## 1. Gunakan alamat dari akar akademi

1. Ketik `pwd` dan pastikan hasilnya berakhir dengan `belajar-programming`. Catat alamat absolut yang ditampilkan. Gunakan `ls` untuk melihat nama berkas dan folder setingkat dengan `00-MULAI-DI-SINI.md`.
2. Di Explorer, buat `cek-path-saya.js` di `02-komputer-dan-terminal/01-file-dan-terminal` jika belum ada. Jika sudah ada pekerjaanmu, baca dahulu dan gunakan berkas itu atau buat salinan dengan nama berbeda. Tulis satu `console.log` dengan teks `Jalur ditemukan.` pada berkas baru dan simpan. Jika memakai nama lain, sesuaikan perintah. Baris itu memberi tanda bahwa Node menemukan sumber dan menjalankannya.
Isi minimal berkas baru pada langkah 2 adalah berikut. Ketik pada file yang baru dibuat, kemudian simpan sebelum menjalankannya.

```js
console.log("Jalur ditemukan.");
```

Dari akar akademi, telusuri nama folder di Explorer. Prediksi hasil perintah, lalu jalankan.

```sh
node 02-komputer-dan-terminal/01-file-dan-terminal/cek-path-saya.js
```

## 2. Gunakan alamat dari dalam modul

Ketik `cd 02-komputer-dan-terminal`. `cd` mengubah folder kerja shell. Cek `pwd` dan coba ulangi perintah lama. Sebelum menjalankan, tulis alamat yang kamu perkirakan akan dicari Node. Folder modul sudah menjadi titik awal. Mengulang namanya di bagian awal argumen membuat Node mencari folder dengan nama yang sama satu tingkat lebih dalam. Gunakan alamat relatif yang sesuai dengan titik awal baru.

```sh
node 01-file-dan-terminal/cek-path-saya.js
```

| Posisi | Bagian path yang dicari | Output bila ditemukan |
| --- | --- | --- |
| Akar akademi | Modul → sesi → berkas | `Jalur ditemukan.` |
| Folder modul | Sesi → berkas | `Jalur ditemukan.` |

Kembali dengan `cd ..`. Prediksi hasil `cd .`, lalu periksa `pwd`. Bandingkan output programmu dengan [contoh](01-contoh-path.js) melalui `node 02-komputer-dan-terminal/01-file-dan-terminal/01-contoh-path.js` dari akar. Versi acuan menampilkan teks yang sama.

## 3. Pertahankan nama berspasi sebagai satu argumen

Buat folder `ruang uji` di bawah `01-file-dan-terminal` melalui Explorer jika belum tersedia. Ketik satu baris output pada `cek.js` di dalam folder uji atau gunakan salinan milikmu. Dari akar akademi, masuk ke folder sesi melalui perintah berikut. Periksa hasil `pwd` sebelum menjalankan berkas.

```sh
cd 02-komputer-dan-terminal/01-file-dan-terminal
pwd
node "ruang uji/cek.js"
```

 Kutip meminta shell meneruskan alamat berspasi itu sebagai satu argumen. Tanpa kutip, shell memisahkan `ruang` dan `uji/cek.js`. Prediksi bagian pertama yang akan dicari Node, lalu buktikan perbaikan dengan membandingkan keluaran.

Sesudah percobaan path berspasi, kembalilah ke akar dengan `cd ../..` lalu periksa `pwd`.

## Praktik mandiri

Untuk kerja mandiri, buat `label-simpan-saya.js` di folder sesi. Target output `Berkas cadangan ditemukan.` persis satu kali. Tentukan path relatif dari akar dan folder sesi tanpa menyalin perintah di atas. Dari folder sesi, cek juga apakah `./label-simpan-saya.js` dan `label-simpan-saya.js` bekerja saat diberikan kepada Node. Di [jurnal](../../30-progres-belajar/JURNAL.md) catat folder kerja, perintah nyata, dan hasil untuk masing-masing. Jika buntu, gambar rute yang dilalui dari folder kerja ke berkas tujuan.

## Debugging dan tes

Pada satu perintah, buat kesalahan ketik pada nama berkas lalu jalankan. `MODULE_NOT_FOUND` dalam percobaan ini menunjukkan file masukan tidak ditemukan. Bandingkan `pwd`, daftar nama dari `ls`, dan tulisan setelah `node`. Koreksi satu bagian dan buktikan output pulih. Jika isi output masih lama, periksa nama tab dan apakah berkas sudah disimpan.

Selesai jika dua folder kerja menghasilkan keluaran yang sama, kamu bisa menjelaskan sebab kegagalan path, dan jurnal menunjukkan perbaikannya.

<details>
<summary>Pemeriksaan otomatis untuk pemelihara</summary>

Latihan teks dan `node --test 02-komputer-dan-terminal/01-file-dan-terminal/uji.test.mjs` memeriksa kontrak contoh lama.

</details>

**Langkah berikutnya** · [02.02 — Amati proses, thread, dan memori](../02-proses-dan-memori/TEORI.md).

**Rujukan** · [R02](../../.internal/research/REFERENSI.md#r02), [R04](../../.internal/research/REFERENSI.md#r04), [R05](../../.internal/research/REFERENSI.md#r05), [R07](../../.internal/research/REFERENSI.md#r07).
