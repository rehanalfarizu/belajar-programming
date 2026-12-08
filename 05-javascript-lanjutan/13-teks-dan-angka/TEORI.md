# 05.13 — Rapikan teks dan format angka di batas tampilan

**Tujuan** · Gunakan metode string dan number sambil menjaga perbedaan nilai kerja dan nilai tampilan.

**Prasyarat** · [05.12 — Periksa respons Fetch sebelum menggunakan data](../12-fetch-dan-validasi/TEORI.md) dan [03.04 — Ubah teks menjadi angka dengan sengaja](../../03-javascript-dasar/04-konversi-tipe/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Tutorial kecil — Format setelah menghitung

Buat `format-saya.mjs` di `05-javascript-lanjutan/13-teks-dan-angka`. Simpan dan jalankan `node 05-javascript-lanjutan/13-teks-dan-angka/format-saya.mjs` dari akar akademi setiap kali menguji satu perubahan.

Gunakan panjang 1,25 meter dan hitung panjang dua potong. Cetak angka kerja lalu bentuk tampilan dengan satuan tetap.

```js
const raw = "  M  ";
const amount = 1.25;
const total = amount * 2;
const label = total.toFixed(2) + " " + raw.trim().toLowerCase();
console.log(total);
console.log(label);
console.log(typeof total, typeof label);
```

Keluaran `2.5`, `2.50 m`, dan `number string`. Ketik `.trim()` sendiri lebih dulu dan amati tertinggalnya huruf besar. Tambahkan `.toLowerCase()`. Ubah panjang ke nol dan cocokkan `0.00 m`. Dalam salinan, tambahkan `+ 1` setelah `toFixed()` dan bandingkan dengan menambah 1 pada `total`. Periksa tipe dan jelaskan pembentukan string pada hasil yang salah.

## Pahami dan telusuri

Laporan persediaan menerima nama satuan yang kadang memiliki spasi di ujung dan perlu menampilkan ukuran dengan dua desimal. Gunakan titik untuk memilih metode dari nilai, lalu tanda kurung untuk memanggilnya. `.trim()` mengembalikan teks tanpa spasi di ujung. `.toLowerCase()` mengembalikan teks huruf kecil. Karena masing-masing menghasilkan string, hasil pertama bisa langsung menjadi penerima titik pada pemanggilan berikutnya. Kedua metode meninggalkan nilai asal.

`toFixed(2)` menghasilkan **string** dengan dua angka desimal untuk nilai berukuran wajar pada latihan ini. Bilangan pecahan pada JavaScript memiliki representasi titik mengambang. Pembulatan mengikuti nilai yang tersimpan, sehingga hasil di batas pembulatan bisa berbeda dari hitungan desimal di kertas. Simpan angka untuk aritmetika dan format hasil setelah semua perhitungan selesai.

| Instruksi | Nilai masuk | Bentuk hasil | Efek |
| --- | --- | --- | --- |
| `rawUnit.trim()` | `"  KG  "` | string `"KG"` | Spasi di ujung hilang |
| `.toLowerCase()` | `"KG"` | string `"kg"` | Nama satuan rapi |
| `amount * 2` | number 1.25 | number 2.5 | Nilai dihitung |
| `total.toFixed(2)` | number 2.5 | string `"2.50"` | Tampilan siap dicetak |

Prediksi keluaran dan tipenya bila `amount` bernilai nol. Prediksi juga nilai `rawUnit` setelah `.trim()` dipanggil.

```sh
node 05-javascript-lanjutan/13-teks-dan-angka/contoh.mjs
```

<details>
<summary>Periksa keluaran</summary>

```text
kg
2.50
number string
```

</details>

## Praktik terbimbing

Pada salinan contoh, gunakan satuan `"  M L  "`. Catat apakah spasi di tengah hilang. Pindahkan sementara pemanggilan format ke sebelum perhitungan dan cek tipe pada tiap langkah.

## Latihan mandiri

Lengkapi `formatStock(rawUnit, amount)` untuk tampilan satu kuantitas. Inputnya string satuan yang berisi satu kata ASCII setelah spasi tepi dihapus, dan number dari nol sampai 1000 dengan paling banyak dua desimal. Kembalikan satu string berisi kuantitas dua desimal, satu spasi, dan satuan dalam huruf kecil. Untuk `" KG "` dan `2.5`, hasilnya `"2.50 kg"`. Tangani nol sebagai kuantitas yang sah. Gunakan hasil return tanpa menulis ke terminal di dalam fungsi.

```sh
node --test 05-javascript-lanjutan/13-teks-dan-angka/uji.test.mjs
```

## Praktikum — Pisahkan nilai hitung dari tampilan

Prediksi hasil untuk `' KG '` dan angka 2.5. Hasilnya `'2.50 kg'`. Uji nol, satuan yang sudah huruf kecil, dan satu angka dengan dua desimal. Telusuri perubahan tipe ketika angka menjadi teks. Pertahankan angka untuk kalkulasi berikutnya supaya operasi penjumlahan dan pengurutan tetap numerik.

Pada variasi mandiri, buat keluaran dengan koma desimal. Tentukan locale dalam kontrak dan tulis perbedaan nilai input serta format keluaran. Jika satuan dapat memuat karakter di luar ASCII, buat kebijakan casing sebelum memperluas kontrak.

## Debugging dan evaluasi

Jalankan `node 05-javascript-lanjutan/13-teks-dan-angka/debug.mjs`. Seharusnya dua nilai 1.25 menghasilkan satu tampilan `2.50`, tetapi program mencetak `1.251.25`. Telusuri nilai dan tipe sebelum tanda `+`. Geser format tampilan ke titik yang sesuai, lalu ulangi dengan nol dan angka bulat.

Selesai jika tes lulus, tabel menunjukkan perubahan tipe dengan benar, dan kamu dapat menjelaskan dampaknya pada penjumlahan. Buat variasi yang menampilkan tiga desimal. Untuk remedial, pecah rantai pemanggilan menjadi satu variabel per langkah. Catat percobaan di [jurnal](../../30-progres-belajar/JURNAL.md).

**Langkah berikutnya** · [05.14 — Amati retensi data di JavaScript](../14-retensi-dan-memori/TEORI.md).

**Rujukan** · [R11](../../.internal/research/REFERENSI.md#r11), [R93](../../.internal/research/REFERENSI.md#r93).
