# 03.13 — Pilih aksi dari beberapa kode tetap

**Tujuan** · Lacak switch, case, break, dan default, lalu bandingkan dengan if.

**Prasyarat** · [03.12 — Baca tata bahasa dan makna ekspresi](../12-tata-bahasa/TEORI.md).

[Pembanding JavaScript](01-contoh-switch.js) · [Berkas diagnosis](02-debug-switch.js). Sunting berkas percobaan dan kerja mandirimu.

## Pahami cara kerjanya

Untuk pilihan dari sejumlah kode yang sudah diketahui, `switch` mengevaluasi nilai pembanding di dalam kurung satu kali. Kurung kurawal mengelompokkan cabang. Setiap `case` menyediakan nilai yang mungkin cocok dengan perbandingan ketat. Tanda titik dua menandai titik masuk cabang. `default` menentukan cabang awal saat tidak ada kecocokan. Begitu masuk sebuah cabang, JavaScript dapat meneruskan eksekusi ke bagian berikut tanpa menguji kecocokan lagi. Perilaku ini disebut *fall-through*. `break` keluar dari switch. Jika switch berada dalam fungsi, `return` juga dapat mengakhiri cabang sekaligus fungsi.

Contoh penyortiran pesanan memakai status tetap. Bila syaratnya berupa rentang angka, seperti kurang dari 20, bentuk `if` sering lebih tepat. Untuk satu pilihan yang hanya punya dua hasil, tambahan switch belum tentu membantu.

## Tunjukkan titik masuk dan titik keluar cabang

Pada kode `simpan`, pencarian berhenti pada nilai case yang cocok. Setelah itu, badan cabang mulai berjalan. Tanpa `break` atau `return` pada posisi yang sesuai, eksekusi dapat meneruskan instruksi dari case berikutnya. Ini berbeda dari pencocokan kondisi baru. Jika kode hanya harus memilih satu pesan, jelaskan bagian mana yang menghentikan eksekusi.

Kode `SIMPAN` mempunyai kapital berbeda dan masuk jalur `default` berdasarkan kontrak. Mengubah cara normalisasi input berarti mengubah perilaku bisnis dan perlu keputusan eksplisit. Gunakan `if` untuk rentang atau gabungan kondisi ketika hal itu membuat kebijakan lebih mudah dibaca.

## Tutorial kecil — Bangun contoh dari berkas kosong

Buat `percobaan-saya.js` di `03-javascript-dasar/13-pilihan-switch` dari Explorer. Simpan dengan **⌘S** setiap kali menguji. Dari akar akademi, jalankan `node 03-javascript-dasar/13-pilihan-switch/percobaan-saya.js`.

1. Ketik `const code = 'pickup';` dan `let label;`. Variabel `label` diawali `undefined` hingga cabang mengisinya.
2. Ketik `switch (code) { case 'pickup': label = 'Ambil'; break; }`. `switch` memilih berdasarkan nilai. `case` menandai nilai yang dicocokkan, `:` memulai bagian cabangnya, dan `break` mengakhiri `switch`. Cetak `label` sesudah blok. Prediksi `pickup`.
3. Tambah `case 'courier': label = 'Kirim'; break;` sebelum `pickup` dan `default: label = 'Tidak dikenal';` di akhir. Uji kedua kode dan satu kode lain. Hapus `break` sebelum kasus berikutnya pada salinanmu, prediksi perubahan label, lalu pulihkan.

## Baca kode, telusuri, dan prediksi

| Langkah | Nilai | Hasil |
| --- | --- | --- |
| `switch (code)` | `"pickup"` | Nilai dibandingkan |
| `case "pickup":` | Cocok | Isi menjadi `"Ambil"` |
| `break;` | Keluar dari switch | Cabang default dilewati |
| `console.log(label)` | Ambil | Satu baris dicetak |

Prediksi hasil untuk kode kurir dan untuk kode yang belum dikenal. Pikirkan apa yang terjadi jika break pada cabang pickup dihapus. Tulis prediksimu sebelum membuka hasil. Jalankan dari terminal pada akar repositori.

```sh
node 03-javascript-dasar/13-pilihan-switch/01-contoh-switch.js
```

<details>
<summary>Periksa hasil contoh</summary>

```text
Ambil
```

</details>

## Praktik terbimbing

Ubah input pada salinanmu ke `"courier"`, cocokkan prediksi, lalu uji satu kode berbeda huruf besar-kecil.

## Latihan mandiri

Layanan peminjaman memiliki kode baru `simpan` → `Masukkan rak` dan `antar` → `Kirim petugas`. Buat `dispatchLabel(code)` di `mandiri-saya.js`. Untuk kode lain kembalikan `Belum dikenal`. Gunakan `switch` dan uji kedua kode, string kosong, serta `SIMPAN`. Catat nilai tiap cabang dan jelaskan pencocokan yang peka kapitalisasi.

Jalankan `node 03-javascript-dasar/13-pilihan-switch/mandiri-saya.js` dari akar akademi. Simpan prediksi, keluaran, dan alasan satu kasus dalam jurnal.

### Cek keluaran dari berkasmu

Panggil fungsi untuk `simpan`, `antar`, string kosong, dan `SIMPAN`. Cetak `Masukkan rak`, `Kirim petugas`, `Belum dikenal`, lalu `Belum dikenal`. Tunjukkan titik keluar dari cabang yang menghasilkan satu pesan.

Dari akar akademi, jalankan pemeriksaan terhadap `mandiri-saya.js` yang kamu buat.

~~~sh
node 03-javascript-dasar/uji-latihan.mjs 03.13
~~~

## Debugging

Jalankan `node 03-javascript-dasar/13-pilihan-switch/02-debug-switch.js` dan catat hasil awal. Kode pickup justru mencetak Kirim. Periksa jalur setelah assignment dan perbaiki titik keluarnya. Tambahkan prediksi jika nilai tidak cocok dengan case apa pun.

## Evaluasi dan penerapan

Tunjukkan dua cabang berhasil dan default lewat tes. Di file kosong, tulis ulang kontrak yang sama memakai if, kemudian jelaskan kapan satu pilihan lebih mudah dipelihara.

**Penerapan** · Kode metode pengiriman merupakan input tetap yang akan muncul pada antarmuka ketika validasi backend diajarkan.

Catat prediksi, hasil tes dan penjelasan di [jurnal](../../30-progres-belajar/JURNAL.md). Gunakan [petunjuk bertingkat](../../30-progres-belajar/TUTOR.md) bila perlu.

**Remedial** · Tandai titik masuk dan titik keluar untuk setiap input. Buat satu baris tabel setiap kali nilai `label` berubah.

<details>
<summary>Kontrak dan tes latihan sebelumnya</summary>

Simpan pekerjaan lama di tempatnya jika kamu pernah menggunakan starter ini. Jalur utama memakai pemeriksaan hasil pada berkas `.js` milikmu.

Lengkapi `deliveryLabel(code)`. Untuk input string `pickup` kembalikan `Ambil`, untuk `courier` kembalikan `Kirim`, dan untuk semua kode lain kembalikan `Tidak dikenal`. Pakai switch. Cobakan string kosong dan satu kode yang berbeda kapitalisasi.

```sh
node --test 03-javascript-dasar/13-pilihan-switch/uji.test.mjs
```

Starter yang belum dikerjakan menghasilkan kegagalan. Simpan jawaban, baca perbedaan hasil, lalu ulangi tes.

</details>

**Langkah berikutnya** · [14 — Tulis pemeriksaan perilaku](../14-pemeriksaan-perilaku.md).

**Rujukan** · [R13](../../.internal/research/REFERENSI.md#r13), [R19](../../.internal/research/REFERENSI.md#r19).
