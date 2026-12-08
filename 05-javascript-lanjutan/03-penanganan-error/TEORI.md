# 05.03 — Bedakan error parsing dan validasi

**Tujuan** · Gunakan try, catch, dan throw dengan batas tanggung jawab yang jelas.

**Prasyarat** · [03.06 — Pilih cabang berdasarkan kondisi](../../03-javascript-dasar/06-kondisi/TEORI.md), [03.09 — Pisahkan hitungan ke dalam fungsi](../../03-javascript-dasar/09-fungsi/TEORI.md), [05.02 — Baca JSON sebagai data](../02-json/TEORI.md).

[Contoh](contoh.mjs) · [Starter](latihan.mjs) · [Tes](uji.test.mjs) · [Debugging](debug.mjs)

## Pahami cara kerjanya

Pembacaan stok bisa gagal karena input rusak atau karena data tidak sesuai aturan usaha. Tangani kedua kejadian dengan cara berbeda agar pemanggil dapat memberi umpan balik yang tepat. `try` menjalankan blok yang dipantau. `catch (error)` menerima nilai yang dilempar jika sebuah instruksi di dalam `try` berhenti dengan error. `throw` menghentikan jalur normal dan mencari penangkap yang sesuai dari panggilan saat ini ke pemanggil sebelumnya. Proses pencarian penangkap itu disebut error propagation.

Batasi `try` pada langkah yang memang ingin ditangani. Pada contoh, hanya parsing ditempatkan dalam `try`. Pemeriksaan bilangan dilakukan sesudahnya, sehingga error aturan bisnis bisa dibedakan. Nilai `null` atau root yang bukan object tidak memenuhi kontrak. Gunakan pemeriksaan tipe sebelum membaca properti untuk menghindari kesalahan tambahan. Pesan yang ditampilkan tidak perlu memuat isi input. `Number.isSafeInteger` memastikan bilangan bulat dapat direpresentasikan dengan tepat sebagai number dalam batas bilangan bulat aman.

## Tutorial kecil — Tangkap format yang gagal

Buat `diagnosis-saya.js` di `05-javascript-lanjutan/03-penanganan-error`. Ketik `const text = '{"stock":0}';`, lalu cetak `JSON.parse(text).stock` untuk mengamati hasil awal. Ganti teks dengan `'{'` dan jalankan `node 05-javascript-lanjutan/03-penanganan-error/diagnosis-saya.js` dari akar. Prediksi bagian mana yang tidak dijalankan setelah parser berhenti.

Ganti perintah cetak dengan blok ini. Uji teks valid dahulu, kemudian teks rusak.

```js
try {
  const candidate = JSON.parse(text);
  console.log(candidate.stock);
} catch (error) {
  console.log(error.name);
}
```

Untuk teks rusak, `catch` menerima objek kesalahan yang mempunyai nama `SyntaxError`. String valid dengan stok negatif masih memberi angka. Format dapat benar meskipun isinya melanggar aturan.

## Tutorial kecil — Jaga batas validasi

Pisahkan hasil parsing ke fungsi agar pemanggil bisa memutuskan bagaimana memberi laporan. Dalam berkas yang sama, tambahkan fungsi berikut dan uji dengan satu pemanggilan sebagaimana blok sebelumnya.

```js
function readStock(text) {
  const candidate = JSON.parse(text);
  const stock = candidate?.stock;
  if (!Number.isSafeInteger(stock) || stock < 0) {
    throw new RangeError('Stok harus bilangan bulat nonnegatif');
  }
  return stock;
}
```

`?.` berhenti jika `candidate` berupa null atau undefined, lalu menghasilkan `undefined` tanpa mencoba mengakses properti. `!` membalik hasil pemeriksaan, dan `||` berarti salah satu kondisi cukup. `new RangeError(...)` membuat objek error yang bisa dibaca pemanggil, sementara `throw` menghentikan jalur fungsi sebelum `return`. Dalam blok `try` pemanggil, panggil `console.log(readStock(text));`. Hasil yang diharapkan untuk `{"stock":0}`, `{"stock":-1}`, dan `{` masing-masing adalah 0, RangeError, dan SyntaxError. Uji pula nilai JSON `null` dan stok string `"0"`.

Pembanding pada sesi ini menambah pesan pengguna saat parsing gagal. Bila kamu menambah penangkap di dalam fungsi, tempatkan validasi setelah blok parsing. Buat satu percobaan yang sengaja menangkap dua jenis error dalam blok yang sama, lalu jelaskan label mana yang berubah.

## Baca simbol dan lacak evaluasi

| Bagian | Peran |
| --- | --- |
| `try { ... }` | Mengawasi pelaksanaan blok |
| `catch { ... }` | Menangani error tanpa membaca objek error asli |
| `throw new SyntaxError("...")` | Membuat dan melempar error kategori sintaks |
| `candidate?.stock` | Berhenti pada null atau undefined dan menghasilkan undefined |

| Teks | Akibat parsing | Pemeriksaan | Hasil |
| --- | --- | --- | --- |
| `{"stock":0}` | object | 0 bilangan bulat aman dan nonnegatif | 0 |
| `{"stock":-1}` | object | gagal batas | RangeError |
| `{` | gagal | tidak dijalankan | SyntaxError |

Urutkan langkah untuk input `null`. Prediksi apakah parser gagal atau kontrak stok yang gagal. Catat jawaban sebelum menjalankan contoh dari akar repositori.

```sh
node 05-javascript-lanjutan/03-penanganan-error/contoh.mjs
```

<details>
<summary>Periksa output setelah membuat prediksi</summary>

```text
0
RangeError
SyntaxError
```

</details>

## Praktik terbimbing

Pada berkas percobaanmu, ubah input terakhir menjadi JSON valid yang field stoknya string. Catat perubahan kategori error, kemudian pulihkan kasus awal.

## Latihan mandiri

Tulis `readStock(text)` untuk teks JSON. Kembalikan `stock` jika nilainya bilangan bulat aman nonnegatif. Lempar `SyntaxError` dengan pesan `JSON stok tidak valid` bila parsing gagal. Lempar `RangeError` dengan pesan `Stok harus bilangan bulat nonnegatif` bila stock hilang atau tidak sesuai. Jangan jadikan data rusak sebagai stok nol.

```sh
node --test 05-javascript-lanjutan/03-penanganan-error/uji.test.mjs
```

Simpan perubahan sebelum menguji lagi. Tes pada starter kosong diharapkan gagal.

## Debugging

Jalankan `node 05-javascript-lanjutan/03-penanganan-error/debug.mjs`. Kode menyamarkan error data sebagai error parsing. Temukan lokasi `try` yang mencakup terlalu banyak langkah. Perbaiki pada salinan lalu periksa beda kategori untuk JSON rusak dan stok negatif. Jika stack trace panjang, mulai dari baris latihan terakhir yang kamu kenali.

## Pilih pemilik pesan dan pemulihan

Buat tabel dengan kolom operasi, kategori error, respons bagi pengguna, data diagnostik yang boleh dicatat, dan efek yang sudah terjadi. Pembaca berkas menangani kegagalan akses seperti `ENOENT`. Parser menandai format yang rusak. Aturan domain menolak nilai yang tidak sesuai. Entry point memilih pesan dan status keluar agar pemanggil tahu apakah pekerjaan berhasil. Simpan penyebab internal secukupnya untuk diagnosis.

Pada salinan, jalankan JSON sah dengan stok `-1` melalui blok `try` yang terlalu luas. Catat bagaimana kesalahan nilai berubah menjadi dugaan format rusak. Persempit `try` ke operasi parsing dan ulangi dengan stok nol, negatif, teks JSON rusak, dan payload `null`. Rancang kapan fungsi perlu meneruskan error yang belum dipahaminya. Tunjukkan satu tes yang membedakan kegagalan saat input rusak dari keberhasilan pada nilai nol.

## Bukti penguasaan

Buktikan perbedaan dokumen rusak, angka nol, nilai salah tipe, dan nilai di luar rentang. Jelaskan di level mana error sebaiknya diterjemahkan untuk pengguna CLI. Catat output, penjelasan, tingkat bantuan, dan tes di [jurnal](../../30-progres-belajar/JURNAL.md).

**Penerapan** · Kesalahan file impor boleh ditampilkan dengan pesan ringkas. Isinya dapat disimpan atau diperiksa sesuai izin tanpa mencetak input mentah.

**Remedial** · Ulangi tabel telusur pada satu input dan ubah hanya satu bagian kode. Jika masih buntu, minta [petunjuk konseptual](../../30-progres-belajar/TUTOR.md).

**Langkah berikutnya** · [Mini Project · Pemeriksaan data label](03-mini-project-data.md).

**Rujukan** · [R13](../../.internal/research/REFERENSI.md#r13), [R47](../../.internal/research/REFERENSI.md#r47), [R19](../../.internal/research/REFERENSI.md#r19).
