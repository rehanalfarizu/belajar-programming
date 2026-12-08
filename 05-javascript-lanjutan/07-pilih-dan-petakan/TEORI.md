# 05.07 — Bandingkan loop dengan filter dan map

**Tujuan** · Gunakan fungsi callback untuk memilih dan mengubah data, lalu jelaskan biaya pilihan.

**Prasyarat** · [03.10 — Proses daftar dengan array](../../03-javascript-dasar/10-array/TEORI.md), [03.11 — Kelompokkan properti dalam object](../../03-javascript-dasar/11-object/TEORI.md), [05.06 — Lacak call stack, microtask, dan timer](../06-antrean-eksekusi/TEORI.md).

[Contoh](contoh.mjs) · [Starter](latihan.mjs) · [Tes](uji.test.mjs) · [Debugging](debug.mjs)

## Pahami cara kerjanya

Sebuah tampilan inventaris perlu nama barang yang tersedia. Pendekatan imperatif menyatakan langkah, seperti memulai daftar kosong, mengulang setiap item, dan menambahkan nama yang memenuhi kondisi. Pendekatan deklaratif menyatakan hasil tiap tahap dengan operasi yang sudah dinamai. Pada array padat, `filter` membuat array baru berisi elemen yang membuat callback bernilai truthy. `map` membuat array baru dari nilai yang dikembalikan callback pada setiap elemen.

Gaya functional programming mengutamakan pengubahan data dengan fungsi yang dapat dikomposisi, sering kali tanpa mengubah input. Rangkaian filter lalu map membantu membaca maksud. Rangkaian itu menelusuri array input dan array hasil filter. Untuk array padat berisi n barang, waktu tetap linear, dan array tambahan dapat menampung hingga n referensi sebelum output. Satu loop memungkinkan hasil sama tanpa array antara; ukuran input dan hasil pengukuran membantu memilih.

## Tutorial kecil — Pilih satu tahap lalu petakan

Buat `pilih-saya.mjs` di `05-javascript-lanjutan/07-pilih-dan-petakan`. Simpan dan jalankan `node 05-javascript-lanjutan/07-pilih-dan-petakan/pilih-saya.mjs` dari akar akademi setiap kali menguji satu perubahan.

Buat dua tiket fiktif dan hitung tiket yang masih terbuka. Tambahkan `filter` dahulu, tampilkan panjang hasil, lalu masukkan tahap `map`.

```js
const tickets = [{ code: "A", open: true }, { code: "B", open: false }];
const openTickets = tickets.filter(ticket => ticket.open);
console.log(openTickets.length);
const codes = openTickets.map(ticket => ticket.code);
console.log(JSON.stringify(codes));
```

Hasilnya `1`, lalu `["A"]`. Panah menerima satu tiket. Callback `filter` menentukan keputusan simpan dan callback `map` mengembalikan kode. Coret tiket tertutup pada jejak di kertas. Prediksi jika urutan tahap ditukar. Kode yang sudah berupa string kehilangan properti `open` yang dipakai penyaring. Buat salinan dengan blok panah yang lupa `return`, lihat angka panjang hasil, lalu pulihkan.

Uji array kosong dan dua tiket dengan kode sama. Buat versi memakai loop untuk kasus yang sama, lalu bandingkan urutan, jumlah loop, dan array antara.

## Baca simbol dan lacak evaluasi

| Bagian | Peran |
| --- | --- |
| `(item) => item.stock > 0` | Callback yang mengembalikan hasil perbandingan |
| `.filter(...)` | Memilih anggota |
| `.map(...)` | Mengubah setiap anggota yang terpilih |
| `names.push(item.name)` | Menambah satu nilai pada akhir array mutable |

| Tahap | Nama atau objek yang tersisa |
| --- | --- |
| Masuk | Buku, Pensil, Map |
| Filter stok positif | Objek Buku, objek Map |
| Map nama | `["Buku","Map"]` |

Prediksi hasil untuk daftar kosong dan untuk tiga produk dengan stok semuanya nol. Catat jawaban sebelum menjalankan contoh dari akar repositori.

```sh
node 05-javascript-lanjutan/07-pilih-dan-petakan/contoh.mjs
```

<details>
<summary>Periksa output setelah membuat prediksi</summary>

```text
["Buku","Map"]
```

</details>

## Praktik terbimbing

Coba mengganti contoh dengan satu loop dan satu array tujuan. Tulis prediksi sebelum menjalankan. Bandingkan jumlah array baru dan bagian kode yang paling mudah ditinjau.

## Latihan mandiri

Lengkapi `inStockNames(items)` untuk array padat berisi object dengan `name` string dan `stock` bilangan bulat nonnegatif. Kembalikan array nama yang stoknya positif dalam urutan input. Duplikat tetap terhitung sebagai entri berbeda. Gunakan `filter` dan `map`. Pertahankan isi input.

```sh
node --test 05-javascript-lanjutan/07-pilih-dan-petakan/uji.test.mjs
```

Simpan perubahan sebelum menguji lagi. Tes pada starter kosong diharapkan gagal.

## Praktikum — Pertahankan urutan dan duplikat

Siapkan catatan `A:2`, `B:0`, `A:1`, dan `C:3`. Prediksi keputusan predikat masing-masing, array hasil penyaringan, lalu array nama. Hasilnya `['A', 'A', 'C']`. Set akan menghilangkan nama yang sama. Uji semua stok nol dan daftar kosong. Ambil snapshot input sebelum panggilan. Array hasil yang baru masih bisa merujuk object lama ketika kamu menyaring object tanpa mengubah bentuknya.

Untuk variasi, keluarkan label seperti `A · 2` dalam urutan sama dan bandingkan satu loop dengan `filter().map()`. Jelaskan kapan dua tahap lebih mudah dibaca dan kapan hasil ukur menunjukkan perlunya satu lintasan.

## Debugging

Jalankan `node 05-javascript-lanjutan/07-pilih-dan-petakan/debug.mjs`. Hasil berisi null di setiap posisi yang seharusnya terpilih. Pada kasus ini `JSON.stringify` mengubah elemen undefined menjadi null. Periksa baris callback map yang memakai badan dalam kurung kurawal. Pastikan setiap callback tersebut memberi nilai yang dibutuhkan.

## Bukti penguasaan

Tunjukkan hasil untuk satu item nol dan dua item bernama sama. Jelaskan efek jika callback mengubah properti data. Tulis kapan loop tunggal layak dipilih berdasarkan profil atau kebutuhan berhenti dini. Catat output, penjelasan, tingkat bantuan, dan tes di [jurnal](../../30-progres-belajar/JURNAL.md).

**Penerapan** · Pola ini dipakai untuk memilih data yang ditampilkan. Pemfilteran tampilan tidak menggantikan pemeriksaan izin di backend.

**Remedial** · Ulangi tabel telusur pada satu input dan ubah hanya satu bagian kode. Jika masih buntu, minta [petunjuk konseptual](../../30-progres-belajar/TUTOR.md).

**Langkah berikutnya** · [05.08 — Uraikan properti dan buat salinan dangkal](../08-salin-dan-uraikan-data/TEORI.md).

**Rujukan** · [R17](../../.internal/research/REFERENSI.md#r17), [R16](../../.internal/research/REFERENSI.md#r16), [R10](../../.internal/research/REFERENSI.md#r10).
