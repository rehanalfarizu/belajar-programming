# 02.03 — Telusuri bilangan biner dan teks

**Tujuan** · Hitung representasi biner dari satu bilangan dan ukur byte UTF-8 pada satu berkas.

**Prasyarat** · [02.02 — Proses, thread, dan memori](../02-proses-dan-memori/TEORI.md). Mulai dari akar akademi.

## Mengapa nilai dan representasi perlu dibedakan?

Sistem komputer menyimpan data sebagai pola bit. Arti pola bergantung pada aturan yang dipakai untuk membacanya. Misalnya, angka 13 bisa direpresentasikan sebagai pola `00001101` dalam satu byte bilangan bulat tanpa tanda. Jika kamu mengetik `1101` ke file teks, kamu menyimpan empat karakter digit. Dalam UTF-8, keempat digit itu memakai empat byte. Bentuk yang kamu lihat di layar dapat mewakili nilai yang sama dengan cara penyimpanan yang berbeda.

Perbedaan ini berguna saat sebuah layanan membatasi ukuran masukan atau file. Batas dalam byte terkait jumlah data yang disimpan atau dikirim. Jumlah huruf yang terlihat terkait apa yang dibaca pengguna. Aplikasi perlu menentukan satuannya sebelum memeriksa batas.

## 1. Ubah satu bilangan ke biner

Sebuah bit memiliki dua kemungkinan nilai, `0` dan `1`. Dalam biner, posisi dari kanan memiliki bobot `1`, `2`, `4`, `8`, dan seterusnya. Satu byte berisi delapan bit. Nilai 13 bisa dituliskan sebagai `13` dalam desimal dan `1101` dalam biner. Teks `1101` sendiri masih harus diubah menjadi byte saat disimpan sebagai berkas.

1. Buat `tabel-biner-saya.md` di folder `03-bit-byte-dan-teks`. Tulis bobot `8`, `4`, `2`, dan `1` sebagai empat posisi dari kiri.
2. Untuk nilai 13, tandai 8 sebagai `1`. Kurangi 13 dengan 8, sisa 5. Tandai 4 sebagai `1`, sisa 1. Karena sisa kurang dari 2, tandai posisi 2 sebagai `0`. Tandai posisi 1 sebagai `1`, sisa 0.
3. Ketik `printf '%s\n' '1101'` di terminal untuk melihat representasi teks yang kamu peroleh. `printf` menerima aturan tampilan dan teksnya. `%s` mengisi tempat dengan teks, dan `\n` mengakhiri baris. Kutip tunggal menjaga isi yang diteruskan shell. Hasilnya satu baris `1101`.
4. Prediksi dan periksa representasi 10 dengan menjumlahkan bobot di posisi yang kamu tandai. Coba angka 0 dan 15.

| Posisi | Sisa sebelum | Keputusan | Sisa sesudah |
| --- | --- | --- | --- |
| 8 | 13 | Bisa memakai 8, tulis 1. | 5 |
| 4 | 5 | Bisa memakai 4, tulis 1. | 1 |
| 2 | 1 | Sisa kurang dari 2, tulis 0. | 1 |
| 1 | 1 | Bisa memakai 1, tulis 1. | 0 |

Bukti penjumlahan balik dari `1101` adalah `8 + 4 + 0 + 1 = 13`. Nilai nol di posisi bobot 2 menjaga letak posisi lain. Menambah nol di depan mengubah lebar tampilan, sementara nilai bilangan tetap sama.

## 2. Ukur byte pada berkas

Unicode memberi identitas bernomor (*code point*) pada karakter dan simbol. UTF-8 adalah aturan untuk menyimpan code point sebagai byte. `A` memerlukan satu byte. Huruf `é` sebagai satu code point U+00E9 memerlukan dua byte. Tampilan yang serupa dapat tersusun dari code point yang berbeda.

Unicode membantu kita mengenali unsur teks lewat identitasnya. UTF-8 menentukan urutan byte yang dipakai untuk menyimpannya. Terminal dapat menampilkan kedua bentuk yang tampak sama, misalnya U+00E9 dan gabungan `e` dengan tanda aksen U+0301. Karena unsur penyusunnya berbeda, jumlah byte juga dapat berbeda. [Unicode Consortium tentang UTF-8](https://www.unicode.org/faq/utf_bom.html#utf8).

1. Masalahnya adalah memastikan `Aé` muat dalam batas tiga byte. Ketik dua perintah berikut dari akar akademi, satu per satu. Gunakan nama berkas baru yang belum berisi pekerjaanmu.

```sh
printf '%s' 'Aé' > 02-komputer-dan-terminal/03-bit-byte-dan-teks/ukuran-saya.txt
wc -c < 02-komputer-dan-terminal/03-bit-byte-dan-teks/ukuran-saya.txt
```

2. `printf '%s'` mengeluarkan isi teks tanpa menambah newline. Operator `>` menulis keluaran ke berkas dan mengganti isi lama pada nama yang sama. `<` memberikan isi berkas sebagai masukan perintah di kiri. `wc -c` menghitung byte. Spasi sebelum angka pada output dapat berbeda. Angka yang diharapkan adalah `3` jika `é` yang digunakan berupa U+00E9.
3. Tulis prediksi jika format `%s` diganti menjadi `%s\n` dan jalankan ulang kedua perintah. Bandingkan angka 3 dan 4. Newline menjadi satu byte tambahan. Coba ulangi dengan `''` sebagai teks kosong pada format awal dan prediksi nilainya.

| Langkah | Teks masukan | Hasil |
| --- | --- | --- |
| Siapkan `Aé` | Dua code point | `A` dan U+00E9. |
| Simpan sebagai UTF-8 | `printf` menulis masukan tanpa newline. | Tiga byte dalam berkas. |
| Ukur | `wc -c` membaca byte dari berkas. | Angka 3 di terminal. |

## 3. Bedakan newline dan cara menyusun aksen

Gunakan zsh untuk membentuk setiap masukan secara eksplisit. Ketik perintah ini satu per satu. Tanda `|` memberi keluaran perintah di kiri sebagai masukan perintah di kanan, sehingga kamu bisa menghitung tanpa menimpa file latihan. Kutip bertanda `$` meminta zsh mengubah `\u00e9` atau `\u0301` sesuai code point.

~~~sh
printf '%s' $'A\u00e9' | wc -c
printf '%s' $'Ae\u0301' | wc -c
printf '%s\n' $'A\u00e9' | wc -c
~~~

Prediksi terlebih dahulu. Hasilnya `3`, `4`, dan `4`. Pada baris kedua, penyebab tambah satu byte adalah susunan teksnya. Pada baris ketiga, penyebabnya adalah newline yang ditambahkan oleh format. Keluaran angka yang sama dapat mempunyai penjelasan berbeda.

## Praktik mandiri

Kamu memeriksa label nama untuk batas empat byte. Di `tabel-biner-saya.md`, ubah desimal 22 ke biner dengan bobot posisi dan buktikan penjumlahannya. Untuk ukuran berkas baru `label-byte-saya.txt`, tentukan apakah `éé` dan `Aéé` masing-masing muat. Uji juga teks kosong. Gunakan bentuk tanpa newline dan simpan prediksi sebelum perintah. Hasil yang diterima mencakup tabel posisi, jumlah byte nyata setiap kasus, dan keputusan terhadap batas empat byte. Jika buntu, mulai dari jumlah byte satu `é`.

Gunakan U+00E9 untuk tiap `é` pada kontrak ini. Mulai dari prediksi satu label yang pas di batas, satu yang melampaui, dan satu kosong. Pada file percobaan tambahan, pakai susunan aksen gabungan untuk salah satu label. Jangan mengganti keputusan sampai kamu punya angka hasil pengukuran dan bisa menyebut penyebab perbedaannya.

## Debugging dan tes

Jika percobaan `Aé` menghasilkan 4, pisahkan hipotesis newline dari bentuk `é` yang secara visual sama. Uji format tanpa `\n`. Jika hasil masih berbeda, buat masukan U+00E9 dengan `printf '%s' $'A\u00e9'` di shell zsh. `$'…'` memproses `\u00e9` sebagai code point, sehingga percobaan terkontrol dapat diulang. Tulis keluaran itu ke berkas percobaan dengan operator yang sama, lalu ulangi pengukuran.

Selesai jika kamu bisa menerangkan nilai posisi, membedakan tampilan teks dan byte, dan menunjukkan penyebab satu selisih ukuran.

<details>
<summary>Pemeriksaan otomatis untuk pemelihara</summary>

Perintah `node --test 02-komputer-dan-terminal/03-bit-byte-dan-teks/uji.test.mjs` memeriksa starter lama.

</details>

**Langkah berikutnya** · [04 — Mini Project](../04-mini-project.md).

**Rujukan** · [R09](../../.internal/research/REFERENSI.md#r09), [R84](../../.internal/research/REFERENSI.md#r84), [R85](../../.internal/research/REFERENSI.md#r85), [R47](../../.internal/research/REFERENSI.md#r47).
