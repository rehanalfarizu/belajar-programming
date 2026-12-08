# 05.05 — Tunggu hasil dengan Promise dan await

**Tujuan** · Lacak jeda dalam fungsi asinkron dan teruskan kegagalan ke pemanggil.

**Prasyarat** · [03.09 — Pisahkan hitungan ke dalam fungsi](../../03-javascript-dasar/09-fungsi/TEORI.md), [05.03 — Bedakan error parsing dan validasi](../03-penanganan-error/TEORI.md), [05.04 — Lacak scope dan state dalam closure](../04-scope-dan-closure/TEORI.md).

[Contoh](contoh.mjs) · [Starter](latihan.mjs) · [Tes](uji.test.mjs) · [Debugging](debug.mjs)

## Pahami cara kerjanya

Pengecekan persediaan dapat menunggu hasil operasi I/O, yaitu operasi seperti pembacaan berkas atau respons jaringan. Promise mewakili hasil yang mungkin tersedia nanti. Pada awalnya Promise bisa pending. Ketika selesai, ia fulfilled dengan sebuah nilai atau rejected dengan sebuah alasan kegagalan. Fungsi `async` selalu mengembalikan Promise. `await` menunggu hasil sebelum melanjutkan fungsi tersebut. Menunggu tidak memblokir seluruh proses.

Contoh menyuntikkan fungsi `loadStock` yang menirukan pembacaan stok. Fungsi ini dipanggil sekali. Kita memeriksa jumlah barang setelah nilai diterima. Jika loader menolak Promise, `await` melempar alasannya dan fungsi asinkron juga mengembalikan Promise yang rejected bila error tidak ditangkap. Pemanggil bisa memutuskan cara melaporkannya. Bentuk ini dapat diuji lokal tanpa jaringan atau framework.

## Tutorial kecil — Tunggu hasil pemesanan

Buat `reservation-saya.mjs` di `05-javascript-lanjutan/05-promise-dan-await`. Simpan dan jalankan `node 05-javascript-lanjutan/05-promise-dan-await/reservation-saya.mjs` dari akar akademi setiap kali menguji satu perubahan.

Satu petugas membaca kuota. Mulai dengan loader fiktif dan simpan hasil pemanggilannya. Tambahkan pemeriksaan setelah Promise selesai.

```js
async function readQuota() {
  return 4;
}

const pending = readQuota();
console.log(pending instanceof Promise);
const quota = await pending;
console.log(quota >= 4);
```

Keluaran `true`, lalu `true`. `instanceof` menguji hubungan instance dengan tipe Promise. `await` membuka nilai 4 setelah Promise memenuhi hasilnya. Ubah angka menjadi 3 dan ramalkan baris kedua. Pindahkan pemeriksaan ke fungsi `async` dengan loader sebagai parameter. Uji kuota tepat batas dan kuota nol.

Untuk mendiagnosis kegagalan, ganti `return 4` pada salinan dengan `throw new Error("kuota tidak tersedia")`. Hadapkan `await pending` pada `try` dan baca `error.message` dalam `catch`. Pastikan keadaan gagal tetap dapat dibedakan dari hasil `false`. Jelaskan apa yang terjadi jika pemanggil lupa menggunakan `await`.

## Baca simbol dan lacak evaluasi

| Bagian | Peran |
| --- | --- |
| `async function checkStock(...)` | Deklarasi fungsi yang hasilnya Promise |
| `await loadStock()` | Panggil loader dan lanjutkan dengan nilai hasilnya |
| `return stock >= requested` | Memenuhi Promise fungsi dengan hasil perbandingan |
| `const available = await checkStock(...)` | Menunggu hasil di tingkat atas modul .mjs |

| Langkah | Nilai saat itu |
| --- | --- |
| Pemanggil meminta 4 unit | checkStock masuk |
| Loader menyelesaikan Promise | 5 |
| Lanjutan checkStock | Perbandingan 5 ≥ 4 menghasilkan true |
| Pemanggil lanjut | true dicetak |

Prediksi hasil untuk jumlah 5 dan 6. Jika nilai loader adalah Promise yang gagal, jelaskan baris mana yang tidak sempat berjalan. Catat jawaban sebelum menjalankan contoh dari akar repositori.

```sh
node 05-javascript-lanjutan/05-promise-dan-await/contoh.mjs
```

<details>
<summary>Periksa output setelah membuat prediksi</summary>

```text
true
```

</details>

## Praktik terbimbing

Gunakan loader fiktif yang menjalankan `throw new Error("gagal baca")`. Tangkap kegagalan di pemanggil percobaan, tulis kategorinya, lalu pulihkan contoh. Panggil fungsi dengan breakpoint pada perbandingan.

## Latihan mandiri

Lengkapi `checkAvailability(loadStock, requested)`. Loader tanpa argumen mengembalikan Promise yang memuat stok berupa bilangan bulat nonnegatif atau alasan penolakan. Panggil loader tepat sekali, tunggu hasilnya, dan kembalikan boolean true bila stok cukup untuk jumlah diminta. Jika loader gagal, biarkan pemanggil menerima alasan yang sama.

```sh
node --test 05-javascript-lanjutan/05-promise-dan-await/uji.test.mjs
```

Simpan perubahan sebelum menguji lagi. Tes pada starter kosong diharapkan gagal.

## Praktikum — Bedakan Promise, hasil, dan alasan gagal

Buat loader yang Promise-nya baru diselesaikan ketika pemanggil siap merekam kondisi. Tambah penghitung saat loader dipanggil. Simpan fungsi penyelesai dari `new Promise((resolve) => { ... })`. Panggil fungsi ketersediaan, periksa bahwa hasil langsungnya masih Promise dan penghitungnya 1, lalu selesaikan dengan stok 2. Untuk permintaan 2 hasilnya `true`, untuk 3 hasilnya `false`. Gunakan loader baru untuk setiap kasus.

Untuk kegagalan, buat object `const problem = new Error('gagal baca')` lalu tolak Promise dengan object itu. Di sisi pemanggil, cocokkan identitas `error === problem` untuk membedakan alasan asli dari pesan yang kebetulan sama. Pada variasi mandiri, kembalikan jumlah tambahan yang dibutuhkan dan tetap buktikan hanya satu panggilan loader. Catat cara tes menunggu hasil akhir.

## Debugging

Jalankan `node 05-javascript-lanjutan/05-promise-dan-await/debug.mjs`. Stok 5 dan permintaan 4 seharusnya cukup, tetapi program mengeluarkan false. Pasang breakpoint pada perbandingan dan lihat tipe nilai kirinya. Jelaskan kapan Promise berubah menjadi nilai hasil bagi fungsi ini. Jika pengujian asinkron selesai terlalu awal, cek apakah tes menunggu Promise.

## Bukti penguasaan

Tunjukkan keberhasilan untuk nilai tepat batas dan tunjukkan error loader diteruskan. Jelaskan mengapa tes tidak memakai jaringan. Catat output, penjelasan, tingkat bantuan, dan tes di [jurnal](../../30-progres-belajar/JURNAL.md).

**Penerapan** · Pada API toko, stok kosong dan kegagalan mendapatkan data perlu respons yang berbeda.

**Remedial** · Ulangi tabel telusur pada satu input dan ubah hanya satu bagian kode. Jika masih buntu, minta [petunjuk konseptual](../../30-progres-belajar/TUTOR.md).

**Langkah berikutnya** · [05.06 — Lacak call stack, microtask, dan timer](../06-antrean-eksekusi/TEORI.md).

**Rujukan** · [R45](../../.internal/research/REFERENSI.md#r45), [R43](../../.internal/research/REFERENSI.md#r43), [R19](../../.internal/research/REFERENSI.md#r19).
