# 05.06 — Lacak call stack, microtask, dan timer

**Tujuan** · Prediksi urutan sinkron, microtask, dan timer dalam satu modul Node.

**Prasyarat** · [05.04 — Lacak scope dan state dalam closure](../04-scope-dan-closure/TEORI.md), [05.05 — Tunggu hasil dengan Promise dan await](../05-promise-dan-await/TEORI.md).

[Contoh](contoh.mjs) · [Starter](latihan.mjs) · [Tes](uji.test.mjs) · [Debugging](debug.mjs)

## Pahami cara kerjanya

Kode yang dipanggil langsung berjalan pada call stack saat ini. Callback adalah fungsi yang diberikan kepada mekanisme lain untuk dipanggil nanti. `queueMicrotask` menjadwalkan callback pada antrean microtask. Kelanjutan yang didaftarkan dengan `.then` pada Promise yang telah terpenuhi juga dijadwalkan sebagai microtask. Timer menyiapkan callback untuk dijalankan setelah ambang waktu tercapai dan event loop dapat memprosesnya. Nilai nol pada timer tidak menjamin callback berjalan segera.

Dalam contoh, satu modul menjadwalkan dua microtask dan satu timer. Statement sinkron menyelesaikan tugasnya lebih dulu. Dua microtask dipanggil menurut urutan penjadwalannya, kemudian callback timer berjalan. Ini menjelaskan contoh yang dikontrol. Urutan callback I/O, timer lain, dan `process.nextTick` perlu model fase yang lebih rinci.

## Tutorial kecil — Gambar jejak antrean

Buat `antrean-saya.mjs` di `05-javascript-lanjutan/06-antrean-eksekusi`. Simpan dan jalankan `node 05-javascript-lanjutan/06-antrean-eksekusi/antrean-saya.mjs` dari akar akademi setiap kali menguji satu perubahan.

Ketik dua cetakan sinkron. Tambahkan timer di antaranya, lalu masukkan microtask pada baris sebelum cetakan terakhir. Tulis kolom catatan sinkron, microtask, dan timer sebelum menjalankan.

```js
console.log("mulai");
setTimeout(() => console.log("timer"), 0);
queueMicrotask(() => console.log("tinjau"));
console.log("selesai");
```

Keluaran berturut-turut `mulai`, `selesai`, `tinjau`, dan `timer`. Saat `setTimeout` atau `queueMicrotask` menerima panah, badan panah dijadwalkan untuk dipanggil. Tambahkan `Promise.resolve().then(() => console.log("promise"));` tepat sebelum `queueMicrotask`. Catat mengapa `promise` sekarang mendahului `tinjau`.

Untuk percobaan debug, ubah pemanggilan callback ke `console.log("tinjau")` langsung di luar antrean. Catat posisi yang berubah. Jelaskan kenapa menunggu angka waktu tertentu saja membuat pengujian urutan rapuh. Pada kerja mandiri, lakukan assertion setelah Promise fungsi tes selesai.

## Baca simbol dan lacak evaluasi

| Bagian | Peran |
| --- | --- |
| `() => console.log(...)` | Arrow function tanpa parameter. Isi dipanggil oleh penjadwal |
| `setTimeout(callback, 0)` | Mendaftarkan timer |
| `Promise.resolve().then(callback)` | Menjadwalkan kelanjutan Promise yang telah terpenuhi |
| `queueMicrotask(callback)` | Menjadwalkan langsung sebuah microtask |

| Tahap | Output baru | Tugas yang masih menunggu |
| --- | --- | --- |
| Kode sinkron | awal, akhir | callback Promise, microtask langsung, timer |
| Microtask | promise, microtask | timer |
| Timer | timer | kosong |

Tukar posisi pendaftaran kedua microtask di kertas. Prediksi baris mana yang berubah dan mana yang tetap. Catat jawaban sebelum menjalankan contoh dari akar repositori.

```sh
node 05-javascript-lanjutan/06-antrean-eksekusi/contoh.mjs
```

<details>
<summary>Periksa output setelah membuat prediksi</summary>

```text
awal
akhir
promise
microtask
timer
```

</details>

## Praktik terbimbing

Jalankan salinan contoh dengan kedua pendaftaran microtask ditukar. Bandingkan dengan prediksimu. Catat mengapa urutan tidak menunjukkan bahwa JavaScript menjalankan kedua callback secara paralel.

## Latihan mandiri

Isi `traceSequence(report)`. Selama panggilan langsung, kirim `"sinkron"` ke fungsi `report`. Jadwalkan satu microtask untuk mengirim `"microtask"`. Jadwalkan timer untuk mengirim `"timer"`. Kembalikan Promise yang terpenuhi setelah laporan timer dikirim. Argumen `report` tidak melempar dan hanya merekam teks.

```sh
node --test 05-javascript-lanjutan/06-antrean-eksekusi/uji.test.mjs
```

Simpan perubahan sebelum menguji lagi. Tes pada starter kosong diharapkan gagal.

## Praktikum — Amati tiga titik tanpa menebak jeda

Gunakan array dalam salinan untuk merekam log. Ambil snapshot segera setelah memanggil fungsi. Pada titik itu, siapkan pengamatan hanya berisi `sinkron`. Setelah `await` terhadap Promise yang dikembalikan fungsi, harapannya `sinkron`, `microtask`, `timer`. Hubungkan tes ke penyelesaian pekerjaan. Waktu timer nol hanya menyatakan penundaan minimum. Beban mesin dapat menggeser waktu callback.

Kemudian jalankan dua panggilan fungsi yang sama dengan reporter terpisah. Periksa urutan internal masing-masing dan bahwa tiap Promise memenuhi hasilnya sesudah reporter miliknya menerima `timer`. Variasi mandiri adalah merekam perubahan status sebuah pencetak antrean fiktif, lalu menunjukkan satu tes yang gagal jika status selesai diumumkan sebelum callback akhir.

## Debugging

Jalankan `node 05-javascript-lanjutan/06-antrean-eksekusi/debug.mjs`. Berkas debug mengeluarkan teks bernama microtask terlalu dini. Cek apakah kode mengirim sebuah fungsi atau nilai hasil pemanggilan. Jalankan ulang hingga `akhir` dicetak sebelum `microtask`. Bila timer tampak lambat, periksa perbedaan urutan dan durasi pengukuran.

## Bukti penguasaan

Tunjukkan apa yang sudah tercatat segera setelah fungsi dipanggil dan apa yang tercatat setelah Promise terpenuhi. Jelaskan bagaimana loop sinkron panjang menunda callback. Catat output, penjelasan, tingkat bantuan, dan tes di [jurnal](../../30-progres-belajar/JURNAL.md).

**Penerapan** · Pekerjaan CPU berat di event loop dapat memperlambat respons layanan. Ukur gejala dahulu sebelum menambah worker.

**Remedial** · Ulangi tabel telusur pada satu input dan ubah hanya satu bagian kode. Jika masih buntu, minta [petunjuk konseptual](../../30-progres-belajar/TUTOR.md).

**Langkah berikutnya** · [Mini Project — Periksa kapasitas pemesanan](03-mini-project-antrean.md).

**Rujukan** · [R43](../../.internal/research/REFERENSI.md#r43), [R45](../../.internal/research/REFERENSI.md#r45), [R48](../../.internal/research/REFERENSI.md#r48).
