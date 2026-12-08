# 05.12 — Periksa respons Fetch sebelum menggunakan data

**Tujuan** · Bedakan kegagalan permintaan, status HTTP, JSON, dan data yang salah.

**Prasyarat** · [05.11 — Hitung waktu dengan satuan dan zona yang jelas](../11-tanggal-dan-presisi/TEORI.md), [05.05 — Tunggu hasil dengan Promise dan await](../05-promise-dan-await/TEORI.md), serta [05.03 — Bedakan error parsing dan validasi](../03-penanganan-error/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami cara kerjanya

Fetch mengembalikan Promise untuk respons. Saat koneksi gagal, Promise dapat ditolak. Respons HTTP dengan status 404 tetap bisa memenuhi Promise. Pemeriksaan `response.ok` memberi true untuk status sukses 200 sampai 299. `response.json()` membaca badan dan memparse JSON secara asinkron. Sesudah parsing, aplikasi tetap harus memvalidasi tipe data.

Contoh memakai fungsi pembaca yang membuat object `Response` fiktif agar status dan isi bisa diuji tanpa jaringan. `new Response(body, options)` membentuk respons dari teks dan pilihan status. Pada `async () => …`, panah memisahkan daftar parameter kosong dan nilai hasil, sedangkan `async` membungkus hasilnya dalam Promise. Pada klien sungguhan, `fetch(url)` mengirim permintaan ke URL yang diizinkan. Jika layanan lambat, batas waktu atau AbortSignal dapat membatalkan permintaan. Tangani pembatalan sebagai keadaan berbeda dari stok nol. Jaga token dan isi respons di luar pesan yang bisa dilihat pengguna.

## Tutorial kecil — Pisahkan status dan data

Buat `response-saya.mjs` di `05-javascript-lanjutan/12-fetch-dan-validasi`. Simpan dan jalankan `node 05-javascript-lanjutan/12-fetch-dan-validasi/response-saya.mjs` dari akar akademi setiap kali menguji satu perubahan.

Buat respons fiktif yang tidak memakai jaringan. Cetak status dan `ok` dahulu. Tambahkan baris yang membaca JSON. Lakukan setiap percobaan dengan sebuah `Response` baru karena body umumnya dibaca satu kali.

```js
const response = new Response('{"seats":0}', { status: 200 });
console.log(response.status, response.ok);
const record = await response.json();
console.log(record.seats);
```

Keluaran `200 true` kemudian `0`. Ubah status ke 404 dan lihat `ok` menjadi `false` meskipun masih ada respons. Pulihkan status, ganti badan dengan `{`, lalu amati `SyntaxError`. Uji JSON yang sah dengan `{"seats":"0"}` dan bandingkan tipe nilai yang keluar.

Pada berkas percobaan, buat fungsi loader yang menolak Promise. Catat perbedaan antara error saat memperoleh respons, saat membaca body, dan saat memeriksa bentuk data. Gunakan status sintetis dan nilai di tabel mandiri untuk menjalankan semua jalur.

## Baca kode, telusuri, dan prediksi

| Langkah | Data | Hasil |
| --- | --- | --- |
| Pembaca fiktif dipanggil | Pembaca tanpa argumen | Promise Response |
| Periksa `ok` | status 200 | lanjut |
| Tunggu `json()` | object dengan stock | stock = 5 |
| Kembalikan nilai | number 5 | satu hasil |

Prediksi jalur untuk status 404, badan bukan JSON, dan stok berbentuk string. Pada contoh awal, pencetakan masih memakai nilai dari hasil parsing secara langsung. Di latihan, tambahkan pemeriksaan bentuk data. Jalankan dari terminal pada akar repositori.

```sh
node 05-javascript-lanjutan/12-fetch-dan-validasi/contoh.mjs
```

<details>
<summary>Periksa hasil contoh</summary>

```text
5
```

</details>

## Praktik terbimbing

Coba Response dengan status 503 pada salinan contoh. Gunakan try/catch di pemanggil untuk menunjukkan perbedaan respons dan hasil sukses.

Untuk mencoba API `fetch` yang sebenarnya tanpa menghubungi server, ganti pembaca pada salinan dengan fungsi yang mengembalikan `fetch('data:application/json,%7B%22stock%22%3A5%7D')`. Skema `data:` memuat data langsung di URL. Bagian setelah koma adalah bentuk URL dari teks JSON `{"stock":5}`. Untuk respons dari server loopback dengan metode dan status nyata, gunakan lab backend setelah prasyaratnya.

## Latihan mandiri

Lengkapi `readRemoteStock(load, url)`. Panggil `load` tepat satu kali dengan meneruskan `url`. Load mengembalikan Promise Response dan boleh menolak. Jika status bukan sukses lempar Error dengan pesan `Status HTTP tidak berhasil`. Bila JSON sukses tetapi hasilnya `null`, tidak memiliki properti stok, atau stok bukan bilangan bulat aman nonnegatif, lempar Error dengan pesan `Stok tidak valid`. Kembalikan angka stock. Biarkan kegagalan load atau parsing diteruskan.

```sh
node --test 05-javascript-lanjutan/12-fetch-dan-validasi/uji.test.mjs
```

Starter yang belum dikerjakan menghasilkan kegagalan. Simpan jawaban, baca perbedaan hasil, lalu ulangi tes.

## Praktikum — Tempatkan kegagalan pada lapisan yang tepat

Buat fake yang mencatat URL serta jumlah panggilan. Siapkan respons 503 dengan pembaca body yang melempar jika dipanggil. Prediksi pemeriksa status berhenti lebih awal. Lalu uji status sukses dengan JSON rusak, JSON sah yang berisi stok string, nilai `null`, dan stok angka 0. Catat hasil pada setiap tahap, yaitu loader, status, parsing, lalu bentuk data.

Untuk kasus mandiri, tambahkan properti yang boleh hilang dari respons versi lama. Tetapkan default, lalu pastikan stok nol masih sah. Berikan laporan tingkat kegagalan yang bisa dipahami pengguna dan simpan rincian yang diperlukan untuk diagnosis pada batas yang sesuai.

## Debugging

Jalankan `node 05-javascript-lanjutan/12-fetch-dan-validasi/debug.mjs` dan catat hasil awal. Debug menghasilkan angka 5 untuk respons 404 karena status tidak diperiksa. Ubah alur agar gagal sebelum membaca JSON. Buat uji tambahan yang menunjukkan sebuah badan JSON tidak sah tetap gagal.

## Evaluasi dan penerapan

Buktikan respons berhasil, respons status gagal, parse gagal, dan nilai salah tipe. Jelaskan mengapa hasil sukses dengan angka nol harus tetap dapat dipakai.

**Penerapan** · Pemikiran ini dipakai saat UI memanggil API dan saat pengujian kontrak HTTP.

Catat prediksi, hasil tes dan penjelasan di [jurnal](../../30-progres-belajar/JURNAL.md). Gunakan [petunjuk bertingkat](../../30-progres-belajar/TUTOR.md) bila perlu.

**Remedial** · Lacak respons 404 dan respons 200 dengan JSON rusak. Tandai perintah terakhir yang dijalankan di setiap jalur.

**Langkah berikutnya** · [05.13 — Rapikan teks dan format angka di batas tampilan](../13-teks-dan-angka/TEORI.md).

**Rujukan** · [R48](../../.internal/research/REFERENSI.md#r48), [R89](../../.internal/research/REFERENSI.md#r89), [R47](../../.internal/research/REFERENSI.md#r47), [R19](../../.internal/research/REFERENSI.md#r19).
