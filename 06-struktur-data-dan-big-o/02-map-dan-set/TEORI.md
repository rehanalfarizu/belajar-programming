# 06.02 — Pilih struktur data menurut operasinya

**Tujuan** · Bandingkan daftar, himpunan, dan pemetaan untuk data dengan urutan, duplikasi, dan kunci.

**Prasyarat** · [06.01 — Bandingkan cara mencari data](../01-pencarian/TEORI.md).

[Contoh](contoh.mjs) · [Kode awal](latihan.mjs) · [Tes](uji.test.mjs) · [Berkas debugging](debug.mjs)

## Pahami cara kerjanya

Struktur data mengatur cara nilai disimpan dan diakses. Array menyimpan elemen berurutan. `Set` menyimpan nilai unik dan `has` memeriksa keberadaan. `Map` menghubungkan kunci dengan nilai. `get` memberi nilai terkait atau `undefined` jika absen. `set` menyimpan atau mengganti nilai untuk kunci. Pada contoh, kunci adalah kode barang string. Struktur ini bisa dibayangkan seperti daftar hadir, daftar nama unik, dan lembar jumlah hadir per orang. `new Set()` dan `new Map()` membuat koleksi baru. `for (const code of codes)` mengambil nilai satu per satu, mulai dari awal daftar. Pada `counts.get(code) ?? 0`, nol dipakai saat hasil kiri `undefined` atau `null`.

Array menjadi pilihan baik bila urutan dan pengulangan item penting. Set berguna jika pertanyaan utamanya “pernah terlihat?”. Map cocok saat satu kunci perlu membawa data tambahan. Hash table adalah salah satu cara mengimplementasikan struktur dengan akses berbasis kunci. API JavaScript tidak mewajibkan implementasi Map berupa hash table, dan standar mensyaratkan akses rata-rata sublinear terhadap jumlah elemen.

## Tutorial kecil — Pisahkan pertanyaan keanggotaan dan frekuensi

Buat `percobaan-saya.mjs` di `06-struktur-data-dan-big-o/02-map-dan-set`. Jalankan `node 06-struktur-data-dan-big-o/02-map-dan-set/percobaan-saya.mjs` dari akar akademi setiap kali memeriksa satu perubahan.

Ketik `const codes = ["R", "S", "R"];`, lalu buat `Set` kosong. Masukkan satu kode dengan `.add`, cetak `.size`, dan ulangi untuk ketiga kode. Prediksi kapan ukuran berhenti tumbuh. Ganti pertanyaan menjadi “berapa kali R muncul?”. Buat `Map` dan gunakan `.get` untuk membaca hitungan saat ini. Jika tidak ada kunci, mulai dari nol, tambahkan satu, lalu simpan dengan `.set`.

Uji `R` dan kunci `T` yang belum muncul. `Set` menjawab keberadaan. `Map` menyimpan nilai per kunci. Bandingkan biaya menyiapkan kedua struktur dengan membaca array untuk satu permintaan. Pada koleksi kosong periksa ukuran 0 dan bahwa pembacaan kunci yang absen ditangani.

## Baca kode dan prediksi

| Barang | `seen.has(id)` sebelum | `counts.get(id)` sebelum | Hitungan sesudah |
| --- | --- | --- | --- |
| B2 | false | undefined | 1 |
| A1 | false | undefined | 1 |
| B2 | true | 1 | 2 |

Prediksi perubahan jika input ditambah satu kode baru dan satu kode yang sudah ada. Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 06-struktur-data-dan-big-o/02-map-dan-set/contoh.mjs
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
2
2
```

</details>

## Praktik terbimbing

Isi tabel jejak, lalu hapus kode duplikat dari contoh secara sementara. Bandingkan `size` dan hitungan Map sebelum mengembalikan data.

## Latihan mandiri

Buat `countCodes(codes)` untuk array string. Kembalikan `Map` yang memetakan setiap kode ke jumlah kemunculannya. Array kosong memberi Map kosong. Kode dibedakan persis, termasuk huruf besar-kecil. Pertahankan input. Tes memperlihatkan pasangan kunci dan nilai yang diharapkan. Jalankan `node 06-struktur-data-dan-big-o/02-map-dan-set/latihan.mjs`, lalu tes di bawah.

```sh
node --test 06-struktur-data-dan-big-o/02-map-dan-set/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

## Debugging

Jalankan `node 06-struktur-data-dan-big-o/02-map-dan-set/debug.mjs` untuk mengamati gejala awal. Program mengisi satu untuk setiap kemunculan. Periksa nilai lama tepat sebelum `set` dan jelaskan mengapa duplikat seharusnya menambah hitungan. Uji kode yang muncul tiga kali.

## Periksa pemahaman

**Tantangan** · Rancang cara mendeteksi kode duplikat pertama dengan Set. Pertimbangkan kondisi bila seluruh kode unik.

**Refleksi** · Untuk riwayat transaksi, informasi mana yang hilang jika mengganti array dengan Set?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan lulus tes, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Uji dua kode yang sama saja dan tulis isi Map setelah tiap iterasi. Perluas menjadi tiga input. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

**Langkah berikutnya** · [06.03 — Jelaskan pertumbuhan waktu dan memori](../03-big-o/TEORI.md).

**Rujukan** · [R20](../../.internal/research/REFERENSI.md#r20), [R09](../../.internal/research/REFERENSI.md#r09).
