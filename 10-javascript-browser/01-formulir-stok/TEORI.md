# 10.01 — Susun formulir dengan HTML, CSS, dan DOM

**Prasyarat** · [Final Project CSS](../../09-css/06-final-project.md), [Nilai JavaScript](../../03-javascript-dasar/02-nilai-dan-tipe/TEORI.md), [kondisi](../../03-javascript-dasar/06-kondisi/TEORI.md), dan [fungsi](../../03-javascript-dasar/09-fungsi/TEORI.md). Kerjakan tiga bagian secara berurutan. DOM menjadi prasyarat sebelum komponen React. CSS ini juga akan dibandingkan dengan Tailwind pada jalur frontend.

## 1. HTML membentuk dokumen

HTML adalah markup untuk memberi makna dan struktur pada konten. Browser membaca sumber `.html` dan membentuk DOM, yaitu pohon object yang mewakili dokumen. Tag pembuka `<form>` dan penutup `</form>` menandai isi. Element mencakup tag beserta isi atau propertinya di pohon. Attribute seperti `id="stock"` memberi informasi ke browser. Nesting atau penyusunan bertingkat menunjukkan elemen di dalam induknya. Beberapa elemen seperti `input` tidak punya tag penutup. Browser dapat mencoba memperbaiki penyusunan yang tidak sah, sehingga hasil di Inspector perlu dibandingkan dengan sumber.

Buka [contoh HTML](contoh.html) di browser. Lihat `main → form → label dan input` pada tab Elements. Pilih label untuk memindahkan fokus ke input. `for="stock"` dan `id="stock"` mengaitkan keduanya. `type="number"`, `min="0"`, `step="1"`, dan `required` memberi aturan input bawaan. `lang="id"` menyatakan bahasa dokumen. `aria-live="polite"` memungkinkan perubahan status diumumkan tanpa mengambil fokus.

Pada [latihan HTML](latihan.html), buat label dan input stok dengan `id="stock"`, `name="stock"`, tipe number, batas nol, langkah satu, dan wajib diisi. Lengkapi status agar bisa diumumkan. Uji dengan Tab dan aktivasi tombol melalui keyboard. Untuk formulir asli, periksa semantik serta asosiasi label di Inspector.

## 2. CSS memilih gaya dan membentuk layout

CSS mendeskripsikan bagaimana elemen ditampilkan. Pada `.status { color: #163b65; }`, `.status` adalah selector kelas, `color` adalah property, dan `#163b65` nilainya. Kurung kurawal mengapit deklarasi, titik dua memisahkan property dan nilai, serta titik koma mengakhiri deklarasi. Browser mengumpulkan aturan yang cocok dan menjalankan cascade untuk memutuskan deklarasi yang dipakai. Jika asal, kepentingan, dan layer sama, selector kelas punya specificity lebih tinggi daripada selector elemen `p`. Sebagian nilai seperti warna juga diwariskan bila aturan yang memengaruhi elemen mengizinkannya.

Baca [contoh CSS](contoh.css). Prediksi aturan warna untuk status. Hapus class sementara pada salinan HTML, lalu periksa perbedaan di Computed Styles. `display: grid` menyusun anak form mengikuti grid. Tanpa kolom tambahan, elemen mengalir dalam satu kolom. `gap` memberi jarak antarelemen; `rem` mengikuti ukuran font akar. Gunakan [starter CSS](latihan.css) untuk grid form dan jarak antarbaris positif. Periksa juga pada lebar viewport kecil.

## 3. JavaScript menangani peristiwa DOM

[Contoh script](contoh.js) dijalankan oleh browser. `defer` pada script eksternal klasik menunda eksekusi sampai dokumen selesai diparse. `document.querySelector('#stock-form')` mencari elemen berdasarkan id. `addEventListener` mendaftarkan callback. `preventDefault()` menghentikan aksi submit bawaan pada event yang dapat dibatalkan. `valueAsNumber` membaca nilai angka dari input number dan memberi `NaN` bila nilai tidak dapat dikonversi. `textContent` mengisi teks literal. Ia tidak memparse teks sebagai HTML.

| Nilai masukan | Callback membaca | Tindakan |
| --- | --- | --- |
| `0` | Number 0 | Tulis `Stok habis` |
| `3` | Number 3 | Tulis `Stok tersedia` |
| Kosong atau bukan bilangan bulat aman nonnegatif | `NaN` atau angka di luar kontrak | Tulis `Masukkan stok bilangan bulat nonnegatif` bila handler berjalan |

Di browser, validasi bawaan dapat mencegah pengiriman sebelum callback berjalan. Tes sengaja memanggil event submit yang dapat dibatalkan untuk menguji penanganan JavaScript secara terisolasi. Prediksi teks dan perubahan URL sebelum menjalankan. Isi [starter JS](latihan.js) untuk kontrak tabel. Batalkan tindakan submit bawaan. Pertahankan id yang disepakati di HTML dan jangan menyisipkan teks masukan sebagai HTML.

## Uji, debug, dan jelaskan

Buka contoh secara langsung dari Finder atau gunakan server lokal berikut agar halaman uji dapat mengakses iframe pada origin yang sama. Argumen `--directory` membatasi berkas yang disajikan ke folder lab.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory 10-javascript-browser/01-formulir-stok
```

Buka [uji contoh](http://127.0.0.1:8000/uji.html?contoh) dan [uji pekerjaan](http://127.0.0.1:8000/uji.html). Jika port sudah terpakai, jalankan server dengan port lokal lain dan sesuaikan URL. Uji pekerjaan gagal sampai HTML, CSS, dan JS selesai. Hentikan server dengan Control+C. Lakukan juga uji keyboard manual.

Untuk debugging, buat salinan `contoh.html` di folder sama dan ganti nama script ke [debug.js](debug.js). Buka Console dan bandingkan selector pada script dengan id di Elements. Temukan mengapa hasil pencarian `null` dan perbaiki pada salinan. Gunakan tampilan Network jika file CSS atau JS tidak ditemukan.

**Bukti penguasaan** · Jelaskan tag–DOM–aturan CSS–event secara berurutan, buktikan tes, dan buat variasi pesan saat stok mendekati batas. Untuk satu formulir, HTML, CSS, dan DOM bawaan sudah cukup. Komponen framework menjadi pertimbangan saat ada state atau tampilan yang perlu dipakai ulang. Simpan hasil di [jurnal](../../30-progres-belajar/JURNAL.md).

**Rujukan** · [R26](../../.internal/research/REFERENSI.md#r26), [R27](../../.internal/research/REFERENSI.md#r27), [R49](../../.internal/research/REFERENSI.md#r49), [R50](../../.internal/research/REFERENSI.md#r50), [R54](../../.internal/research/REFERENSI.md#r54), [R75](../../.internal/research/REFERENSI.md#r75), [R80](../../.internal/research/REFERENSI.md#r80), [R81](../../.internal/research/REFERENSI.md#r81).

**Langkah berikutnya** · [10.02 — Gunakan delegasi event](../02-event-dan-dom/TEORI.md).
