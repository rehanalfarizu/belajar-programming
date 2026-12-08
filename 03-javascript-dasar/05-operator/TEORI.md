# 03.05 — Hitung dan bandingkan nilai

**Tujuan** · Jelaskan urutan operasi dan hasil perbandingan ketat maupun operator logika pada boolean.

**Prasyarat** · [03.04 — Ubah teks menjadi angka dengan sengaja](../04-konversi-tipe/TEORI.md).

[Pembanding JavaScript](01-contoh-operator.js) · [Berkas diagnosis](02-debug-operator.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

Operator bekerja pada nilai yang disebut operand. `+`, `-`, `*`, dan `/` melakukan aritmetika atas number. `%` menghitung sisa pembagian. Untuk menghindari kebingungan, pakai tanda kurung untuk menegaskan bagian yang dihitung dahulu. `===` memeriksa kesamaan tanpa menyamakan tipe. `<`, `<=`, `>`, dan `>=` membandingkan urutan. Pada operand boolean, `&&` benar jika keduanya benar, `||` benar jika minimal satu benar, dan `!` membalik nilai boolean. `&&` dan `||` bisa berhenti lebih awal jika sisi kiri sudah menentukan hasil.

Operator menentukan cara bagian ekspresi dikelompokkan. Pada `2 + 3 * 4`, perkalian dikelompokkan sebelum penjumlahan. Pada `(2 + 3) * 4`, tanda kurung mengubah kelompoknya. Untuk operator biner ini, JavaScript membaca nilai operand dari kiri ke kanan sambil menghormati struktur kelompok. Jangan menyimpulkan bahwa semua operasi selalu dilakukan dari kiri ke kanan.

Seperti memeriksa tiket, status aktif dan jumlah tiket yang cukup adalah dua syarat terpisah. Simpan tiap kondisi dalam nama yang jelas jika gabungannya sulit dibaca. Untuk latihan harga, gunakan rupiah dalam satuan bulat. Representasi number dapat membulatkan sebagian pecahan biner.

## Uraikan aritmetika dan keputusan

Satu ekspresi dapat memuat dua keputusan bisnis. Hitung total dahulu, kemudian periksa syarat promo. Kurung menegaskan apakah kemasan dikenakan pada tiap paket atau sekali per pesanan. Untuk dua produk seharga 3000 dan kemasan 500, biaya per paket memberi total 7000. Biaya kemasan sekali saja memberi total 6500. Kedua ekspresi sah, tetapi mewakili aturan berbeda.

Pisahkan syarat promo menjadi batas total dan status anggota. Ketika total tepat 7000, perbedaan `>=` dan `>` menentukan apakah syarat pertama terpenuhi. Boolean `false` pada anggota tetap membuat hasil akhir `false` ketika memakai `&&`. Jejak dua keputusan membantu menguji batas angka dan status secara terpisah.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/05-operator` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/05-operator/percobaan-saya.js`.

1. Satu paket memuat barang 2.000 dan kemasan 1.000, dengan dua paket. Ketik `const total = (2000 + 1000) * 2;` dan cetak total. Kurung mengelompokkan harga paket dahulu. Prediksi hasil bila kurung dihapus.
2. Promo berlaku jika total mencapai 5.000 dan pembeli anggota. Ketik `const enoughTotal = total >= 5000;` dan `const isMember = false;`. `>=` menghasilkan Boolean dan batasnya inklusif.
3. Tambahkan `console.log(enoughTotal && isMember);`. Dengan dua masukan Boolean, `&&` menghasilkan benar ketika keduanya benar. Prediksi, jalankan, lalu ubah status anggota dan ulangi.

## Baca kode dan prediksi

| Langkah | Ekspresi | Nilai | Output |
| --- | --- | --- | --- |
| 1 | `(2000 + 1000) * 2` | 6000 | — |
| 2 | `total >= 5000` | true | — |
| 3 | `enoughTotal && isMember` | false | — |
| 4 | Console | 6000 dan false | Dua baris |

Prediksi keluaran jika `isMember` diganti `true`. Lalu prediksi `"6000" === 6000`. Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 03-javascript-dasar/05-operator/01-contoh-operator.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
6000
false
```

</details>

## Praktik terbimbing

Coba hilangkan tanda kurung dari perkalian pada salinanmu. Hitung ulang sebelum menjalankan. Pulihkan contoh dan catat bedanya.

## Latihan mandiri

Toko menjual dua paket berisi barang 3.000 dan kemasan 500. Buat `mandiri-saya.js`. Tampilkan total dan status promo. Batas promo 7.000 dan pelanggan perlu menjadi anggota. Uji anggota `true` dan `false`, lalu uji ketika paket tinggal satu. Periksa baik batas angka maupun syarat keanggotaan. Jelaskan peran kurung pada perhitungan.

Jalankan `node 03-javascript-dasar/05-operator/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

### Cek keluaran dari berkasmu

Pada data acuan, pakai dua paket dengan biaya kemasan per paket dan status anggota `true`. Cetak `7000`, lalu `true` pada baris terpisah. Tetap jalankan percobaan anggota `false` dan satu paket secara manual.

Dari akar akademi, jalankan pemeriksaan terhadap `mandiri-saya.js` yang kamu buat.

~~~sh
node 03-javascript-dasar/uji-latihan.mjs 03.05
~~~

## Debugging

Jalankan `node 03-javascript-dasar/05-operator/02-debug-operator.js` untuk mengamati gejala awal. Program salah menghitung harga ketika tanda kurung hilang. Tulis subekspresi yang dievaluasi pertama. Setelah memperbaiki urutan, ulangi dengan satu dan dua paket. Jika hasil pembanding di batas keliru, periksa `>=` dan `>`.

## Periksa pemahaman

**Tantangan** · Buat tabel empat kombinasi true dan false untuk dua syarat. Tambahkan kolom hasil `&&` dan `||`.

**Refleksi** · Apa dampak memilih pembanding yang salah tepat pada batas promo?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Hitung setiap subekspresi secara terpisah sebelum memasangkannya ke operator berikutnya. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Hitung total dua paket berisi barang `3000` rupiah dan kemasan `500` rupiah per paket. Pelanggan memperoleh penanda promo hanya jika total minimal `7000` dan pelanggan adalah anggota. Input anggota adalah `true`. Cetak total dan penanda promo, satu per baris. Jalankan `node 03-javascript-dasar/05-operator/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/05-operator/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [Mini Project harga](03-mini-project-harga.md).

**Rujukan** · [R11](../../.internal/research/REFERENSI.md#r11), [R12](../../.internal/research/REFERENSI.md#r12).
