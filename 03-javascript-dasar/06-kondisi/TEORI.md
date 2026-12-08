# 03.06 — Pilih cabang berdasarkan kondisi

**Tujuan** · Lacak if, else if, dan else pada input di bawah, tepat pada, dan di atas batas.

**Prasyarat** · [03.05 — Hitung dan bandingkan nilai](../05-operator/TEORI.md).

[Pembanding JavaScript](01-contoh-percabangan.js) · [Berkas diagnosis](02-debug-percabangan.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

Percabangan memilih blok instruksi berdasarkan kondisi. `if` memeriksa kondisi awal. Bila salah, `else if` memeriksa kondisi berikutnya. `else` menangani nilai yang tidak masuk kondisi sebelumnya. Blok adalah kelompok instruksi di antara kurung kurawal. Pada satu rantai, hanya cabang pertama yang cocok yang berjalan.

Tanda `(` dan `)` mengapit kondisi. Kurung kurawal membatasi blok yang dijalankan jika cabangnya dipilih. Menambah indentasi membantu pembaca menemukan isi blok. Catat kondisi sebagai true atau false sebelum menelusuri blok.

Bayangkan loket dengan tiga jenis tiket. Urutan syarat penting bila dua syarat bisa sama-sama benar. Syarat `score >= 90` harus ditempatkan sebelum `score >= 75` jika keduanya memberi label berbeda. Nilai tepat di batas perlu contoh sendiri. Gambarkan flowchart dengan satu belah ketupat per keputusan dan beri label benar/salah pada panah.

## Telusuri batas sebelum menulis kondisi

Satu kelompok syarat dapat saling tumpang tindih. Suhu 31 memenuhi `>= 20` dan `>= 30`, sehingga urutan pemeriksaan menentukan label yang dipilih. Bila label Panas harus berlaku mulai 30, letakkan syarat yang lebih sempit dahulu atau nyatakan batas atas secara eksplisit pada kondisi Nyaman.

| Suhu | Jejak yang perlu dijelaskan |
| --- | --- |
| 19 | Dua pengujian awal gagal, sehingga kasus sisa dipakai. |
| 20 | Gagal pada 30 dan diterima tepat di ambang Nyaman. |
| 30 | Diterima tepat di ambang Panas dan cabang berikutnya dilewati. |

Satu rantai `if` memberi satu keputusan. Dua `if` yang berdiri sendiri dapat menjalankan dua tindakan pada data yang sama. Pilih bentuk berdasarkan apakah kedua tindakan harus saling eksklusif.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/06-kondisi` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/06-kondisi/percobaan-saya.js`.

1. Tulis `const score = 75;`. Buat satu cabang `if (score >= 90) { console.log("Sangat baik"); }`. Kurung biasa menampung syarat, dan kurung kurawal membatasi badan cabang. Prediksi output sebelum mencoba nilai 75 dan 90.
2. Setelah kurung kurawal terakhir, sambung `else if (score >= 75) { console.log("Lulus"); }`. Syarat kedua diperiksa ketika syarat pertama gagal. Tutup rantai dengan `else { console.log("Remedial"); }` untuk jalur sisanya.
3. Jalankan dengan 75, 90, dan 74. Tukar urutan syarat, prediksi label 90, dan jelaskan kenapa syarat yang lebih luas bisa mengambil kasus syarat yang lebih sempit. Pulihkan urutan awal.

## Baca kode dan prediksi

| Langkah | `score` | Kondisi | Efek |
| --- | --- | --- | --- |
| 1 | 75 | `75 >= 90` salah | Lewati cabang pertama |
| 2 | 75 | `75 >= 75` benar | Cetak `Lulus` |
| 3 | 75 | `else` tidak diperiksa | Selesai |

Prediksi hasil untuk `74`, `75`, `90`, dan `100`. Lingkari cabang yang tidak dijalankan. Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 03-javascript-dasar/06-kondisi/01-contoh-percabangan.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
Lulus
```

</details>

## Praktik terbimbing

Ubah nilai pada salinanmu ke `90`. Tukar urutan dua syarat dan periksa hasil berdasarkan tabel. Pulihkan setelah itu.

## Latihan mandiri

Panel cuaca menggunakan suhu bulat fiktif. Di `mandiri-saya.js`, tampilkan satu label. `Panas` mulai 30, `Nyaman` dari 20 sampai 29, dan `Dingin` di bawah 20. Uji 19, 20, 29, 30, dan 31. Catat kasus batas yang akan gagal jika satu pembanding memakai `>` alih-alih `>=`.

Jalankan `node 03-javascript-dasar/06-kondisi/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

### Cek keluaran dari berkasmu

Gunakan suhu `30` sebagai data acuan untuk tes dan tampilkan hanya `Panas`. Setelah itu, periksa empat suhu lain secara manual. Tunjukkan perubahan hasil jika pembanding tepat batas ditulis sebagai `>`.

Dari akar akademi, jalankan pemeriksaan terhadap `mandiri-saya.js` yang kamu buat.

~~~sh
node 03-javascript-dasar/uji-latihan.mjs 03.06
~~~

## Debugging

Jalankan `node 03-javascript-dasar/06-kondisi/02-debug-percabangan.js` untuk mengamati gejala awal. Saat suhu tepat `30` menghasilkan label yang keliru, baca ekspresi di cabang pertama dengan mengganti nama variabel menjadi nilai numerik. Perbaiki dan ulangi pada `29`, `30`, dan `31`. Bila kedua cabang menghasilkan output, periksa apakah kamu memakai dua `if` terpisah.

## Periksa pemahaman

**Tantangan** · Rancang kategori keempat untuk suhu minimal `40`. Tulis kondisi dalam urutan yang membuat semua kategori dapat dicapai.

**Refleksi** · Apa yang harus dipastikan tentang input pengguna sebelum aturan klasifikasi ini dipakai?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Tulis setiap kondisi sebagai pertanyaan ya/tidak dan lacak dari atas sampai satu jawaban ya. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Klasifikasikan suhu fiktif dalam bilangan bulat. `30` ke atas menghasilkan `Panas`, `20` sampai `29` menghasilkan `Nyaman`, sisanya `Dingin`. Gunakan satu rantai kondisi dan cetak label pertama untuk suhu tetap `30`. Uji manual lagi dengan `19`, `20`, `29`, dan `31` lalu pulihkan `30` untuk tes. Nilai sudah berupa integer. Jalankan `node 03-javascript-dasar/06-kondisi/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/06-kondisi/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [Mini Project layanan](03-mini-project-layanan.md).

**Rujukan** · [R11](../../.internal/research/REFERENSI.md#r11), [R13](../../.internal/research/REFERENSI.md#r13).
