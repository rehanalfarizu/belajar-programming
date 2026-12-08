# 03.08 — Hentikan loop pada kondisi yang tepat

**Tujuan** · Tunjukkan perubahan menuju kondisi berhenti dan jelaskan break serta continue.

**Prasyarat** · [03.07 — Ulangi pekerjaan dengan for](../07-perulangan-for/TEORI.md).

[Pembanding JavaScript](01-contoh-while.js) · [Berkas diagnosis](02-debug-while.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

`while` memeriksa syarat sebelum tiap putaran. Gunakan saat kamu ingin mengulang selama suatu kondisi masih benar. `break` keluar dari pengulangan terdekat. `continue` mengakhiri putaran sekarang dan kembali ke pemeriksaan berikutnya. Saat penghitung diubah manual, perubahan itu harus terjadi sebelum `continue` pada cabang yang membutuhkannya.

Bayangkan mengisi wadah sedikit demi sedikit. Jarak dari target harus berkurang jika jumlah awal belum cukup. Jika program selalu mengulang dengan keadaan yang sama, kondisi mungkin tidak pernah salah. Hentikan program percobaan dengan **Control+C** di terminal. Debugger membantu memeriksa dua putaran pertama tanpa menunggu program selesai.

## Buktikan kemajuan menuju batas

Pada kasus mengisi wadah, ada dua hal yang dijaga. Dosis harus positif agar volume bertambah, dan kondisi harus berhenti saat target sudah dicapai atau terlampaui. Dari 0 dengan dosis 4 dan target 10, volume bergerak 0, 4, 8, 12. Setelah 12, kondisi `volume < target` menjadi salah. Syarat `volume !== target` akan tetap benar karena deretnya tidak menyentuh 10.

Untuk target 0, kondisi sudah salah sebelum putaran pertama. Periksa keadaan awal dan perubahan pada cabang `continue`. Keduanya membantu memastikan pengulangan berhenti. Batas waktu alat tes membantu mendeteksi program percobaan yang tidak selesai, tetapi akar masalah tetap harus ditemukan lewat jejak.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/08-perulangan-while` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/08-perulangan-while/percobaan-saya.js`.

1. Buat hitung mundur yang berhenti di nol. Ketik `let remaining = 4;`, lalu `while (remaining > 0) { remaining = remaining - 1; console.log(remaining); }`. Karena `while` mengecek syarat di awal, prediksi urutan mulai dari 4 dan dari 0.
2. Di antara pengurangan dan tampilan, tambah `if (remaining === 0) { break; }`. `break` segera mengakhiri loop. Prediksi baris mana yang hilang.
3. Setelah pengecekan nol dan sebelum tampilan, tambah `if (remaining === 2) { continue; }`. `continue` melewati sisa badan putaran ini. Karena pengurangan sudah dilakukan, loop masih maju. Uji dengan 4, lalu ulangi setelah mengganti nilai awal dengan 2.

## Baca kode dan prediksi

| Putaran | `remaining` sebelum | Sesudah pengurangan | Efek |
| --- | --- | --- | --- |
| 1 | 4 | 3 | cetak 3 |
| 2 | 3 | 2 | `continue` |
| 3 | 2 | 1 | cetak 1 |
| 4 | 1 | 0 | `break` |

Prediksi output jika `remaining` mulai dari nol. Apakah badan berjalan? Catat prediksimu sebelum menjalankan contoh dari terminal pada akar repositori.

```sh
node 03-javascript-dasar/08-perulangan-while/01-contoh-while.js
```

Bandingkan dengan hasil contoh setelah mencatat prediksi.

<details>
<summary>Lihat output contoh</summary>

```text
3
1
```

</details>

## Praktik terbimbing

Jalankan salinanmu dengan debugger dan amati penghitung. Tandai baris yang dilewati oleh `continue`. Tulis alasan `break` pada nol mencapai efek yang diinginkan.

Jika kebutuhan menyatakan “jalankan setidaknya sekali”, ada bentuk `do { ... } while (kondisi);`. Kata kunci `do` membuka badan yang dijalankan dahulu. Setelah kurung kurawal penutup, `while (...)` memeriksa syarat untuk memulai putaran berikutnya. Titik koma mengakhiri statement. Prediksi berapa baris dicetak oleh variasi berikut dan bandingkan dengan `while` yang memeriksa kondisi sebelum badan.

```js
let attempts = 1;
do {
  console.log(attempts);
  attempts = attempts + 1;
} while (attempts < 1);
```

## Latihan mandiri

Sebuah wadah kosong perlu terisi setidaknya 10 liter. Tambahkan 4 liter setiap putaran. Buat `mandiri-saya.js` dengan `while`. Cetak jumlah putaran dan volume akhir. Uji target 10, 8, dan 0. Target nonnegatif dan dosis positif. Catat kondisi berhenti yang tetap aman ketika volume pertama kali melampaui target.

Jalankan `node 03-javascript-dasar/08-perulangan-while/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

### Cek keluaran dari berkasmu

Gunakan target 10 dan dosis 4. Cetak jumlah putaran `3` lalu volume akhir `12` pada baris berbeda. Uji target 8 dan 0 melalui salinan serta jelaskan bagaimana syarat berhenti dievaluasi.

Dari akar akademi, jalankan pemeriksaan terhadap `mandiri-saya.js` yang kamu buat.

~~~sh
node 03-javascript-dasar/uji-latihan.mjs 03.08
~~~

## Debugging

Jalankan `node 03-javascript-dasar/08-perulangan-while/02-debug-while.js` untuk mengamati gejala awal. Pengisian berhenti terlalu cepat. Selidiki apakah kondisi membandingkan isi dan target dengan arah yang benar. Baca nilai isi sebelum badan loop. Untuk simulasi berhenti yang keliru, analisis dulu di debugger sebelum mencoba input yang bisa membuat loop tak berakhir.

## Periksa pemahaman

**Tantangan** · Jika wadah dilarang melampaui kapasitas, jelaskan aturan tambahan untuk dosis terakhir.

**Refleksi** · Apa asumsi tentang dosis yang membuat algoritma dijamin berhenti?

**Selesai jika** · Prediksimu punya alasan, latihan memenuhi kriteria dan hasil uji cocok, serta kamu bisa menjelaskan gejala dan sebab bug. Catat bukti di [jurnal](../../30-progres-belajar/JURNAL.md).

**Remedial** · Isi tiga baris tabel dengan isi wadah, target, dan hasil kondisi. Tambahkan baris untuk kondisi berhenti. Gunakan [petunjuk bertahap](../../30-progres-belajar/TUTOR.md) jika masih buntu.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Sebuah wadah memuat `0` liter. Tambahkan `4` liter per putaran dengan `while` sampai setidaknya `10` liter. Input tetap nonnegatif dan dosis positif. Cetak jumlah putaran dan isi akhir pada dua baris. Uji manual target nol sebelum memulihkan target `10`. Jalankan `node 03-javascript-dasar/08-perulangan-while/latihan.mjs`, lalu tes di bawah.

```sh
node --test 03-javascript-dasar/08-perulangan-while/uji.test.mjs
```

Tes memeriksa hasil latihan. Pada starter, kegagalan adalah tanda pekerjaan belum selesai. Simpan perubahan sebelum menjalankan tes lagi.

</details>

**Langkah berikutnya** · [Mini Project stok](03-mini-project-stok.md).

**Rujukan** · [R14](../../.internal/research/REFERENSI.md#r14), [R15](../../.internal/research/REFERENSI.md#r15).
