# 06.06 — Gunakan stack dan queue

**Tujuan** · Pilih struktur menurut urutan keluarnya data dan lacak perubahan isi setelah operasi.

**Prasyarat** · [06.05 — Pengurutan](../05-pengurutan/TEORI.md) dan [03.10 — Array](../../03-javascript-dasar/10-array/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami dan telusuri

Stack atau tumpukan bekerja dengan aturan LIFO, *last in, first out*. Operasi undo mengambil perubahan paling baru. Queue atau antrean memakai FIFO, *first in, first out*. Nomor yang datang dulu dilayani dulu. Keduanya bisa memakai array pada program kecil. Tanda titik pada `history.push('A')` memilih metode `push` dari array dan kurung memanggilnya. `push` menambah entri di belakang, `pop` mengambil dan membuang entri terakhir, dan `shift` mengambil dan membuang entri pertama. Memanggil `pop()` atau `shift()` pada array kosong menghasilkan `undefined`.

Pada model array dinamis, menambah dan mengambil di ujung umumnya berbiaya konstan secara amortisasi. Memanggil `shift()` pada implementasi yang menggeser indeks membutuhkan kerja sebanding dengan panjang antrean. Untuk antrean besar, gunakan indeks kepala yang maju atau struktur yang memang mendukung kedua ujung. Jika memakai indeks kepala, rencanakan pelepasan slot lama agar referensi tidak tertahan.

| Aksi | Isi sebelum | Nilai keluar | Isi sesudah |
| --- | --- | --- | --- |
| Masukkan A lalu B | kosong | — | `[A, B]` |
| Undo dengan `pop` | `[A, B]` | B | `[A]` |
| Layani antrean dengan `shift` | `[A, B]` | A | `[B]` |

Prediksi hasil jika penambahan C dilakukan sebelum kedua proses pengambilan. Prediksi juga hasil operasi pengambilan ketiga bila hanya ada dua entri.

```sh
node 06-struktur-data-dan-big-o/06-stack-dan-queue/contoh.mjs
```

Contoh mencetak `Undo: B` dan `Dilayani: A`. Coba prediksi kedua pada salinan.

## Tutorial kecil — Buktikan urutan pengambilan

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/06-stack-dan-queue`. Jalankan `node 06-struktur-data-dan-big-o/06-stack-dan-queue/percobaan-saya.mjs` dari akar akademi setelah setiap penambahan.

Buat array riwayat dan antrean. Masukkan `A`, `B` ke keduanya dengan `push`. Ambil dengan `pop` dari riwayat dan `shift` dari antrean. Prediksi `B` dan `A` sebelum jalan. Tulis isi yang tersisa lalu ulangi sampai kosong.

Ganti `shift` dengan `pop` pada antrean percobaan. Tunjukkan perubahan pelanggan yang dilayani. Untuk antrean besar, coba indeks kepala dan catat kapan entri lama masih ditahan array. Jelaskan kapan pemadatan diperlukan.

## Eksperimen — Ukur disiplin antrean dan biaya pengambilan

Buat antrean berisi nomor 0 sampai `n - 1`. Pada salinan pertama, baca dengan `shift` sampai habis. Pada salinan kedua, baca indeks kepala dan majukan satu posisi. Keduanya harus menghasilkan nomor yang sama dalam urutan sama. Untuk 4, 8, dan 16, hitung jumlah pengambilan serta jumlah slot yang model pergeseran perlu pindahkan. Pada 4, perpindahan modelnya `3 + 2 + 1 + 0 = 6`. Runtime dapat mengoptimalkan implementasi array, sehingga rumus ini adalah model kerja, sedangkan waktu nyata diukur terpisah.

Jika menggunakan indeks kepala, tentukan kapan referensi pada slot yang sudah dibaca boleh dilepas dan cek pola pemadatan. Uji selang datang dan dilayani, serta pengambilan ketika kosong, supaya versi cepat menjaga FIFO.

## Latihan mandiri

Lengkapi `servePickups(events)`. Masukan adalah array padat hingga 50 object. `{ type: 'arrive', id: 'A' }` menambahkan satu ID string. `{ type: 'serve' }` mengambil antrean terdepan bila tersedia. Abaikan pelayanan ketika antrean kosong. Kembalikan `{ served, waiting }` yang berisi dua array ID dalam urutan dilayani dan urutan menunggu. Pertahankan input dan duplikat.

```sh
node --test 06-struktur-data-dan-big-o/06-stack-dan-queue/uji.test.mjs
```

## Debugging dan evaluasi

Jalankan `node 06-struktur-data-dan-big-o/06-stack-dan-queue/debug.mjs`. Antrean mencetak `C` untuk orang pertama yang dilayani. Jejak ujung array yang dipakai, perbaiki salinannya, lalu uji input kosong dan tiga entri. Tentukan operasi mana yang cocok untuk undo.

Selesai jika kamu bisa membuktikan urutan FIFO dan LIFO dengan tiga ID, menjelaskan perilaku kosong, dan meluluskan tes. Untuk remedial, gambar panah masuk dan keluar pada tiap ujung array.

**Langkah berikutnya** · [06.07 — Ikuti referensi pada linked list](../07-linked-list/TEORI.md).

**Rujukan** · [R09](../../.internal/research/REFERENSI.md#r09), [R92](../../.internal/research/REFERENSI.md#r92).
