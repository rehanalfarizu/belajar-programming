# 13.02 — Bangun REST dengan batas masukan yang jelas

**Prasyarat** · [13.01 HTTP dan Express](../01-http-dan-express/TEORI.md), JSON, serta validasi dari Modul 05.

## Model mental — Resource, representasi, dan penolakan

Resource adalah benda yang dituju API, misalnya koleksi ruang atau satu reservasi. URI menamai resource dan method menyatakan maksud. JSON membawa representasi data. Header `Content-Type` menjelaskan tipe badan. Sebelum menyimpan, periksa tipe media, ukuran, parsing, bentuk data, serta aturan domain. Status sukses harus sesuai efek yang benar-benar terjadi.

Uji empat hasil terpisah pada fixture lokal. Dapatkan daftar kosong yang sah. Buat resource dengan masukan sah. Tolak JSON rusak sebelum perubahan data. Tolak angka kursi di luar kontrak setelah parsing berhasil. Pada konflik, baca keadaan akhir dan jelaskan kapan 409 sesuai. Nyatakan kontrak status pendukung dalam proyek. [RFC 9110 · HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html).

## Tutorial kecil — Pisahkan data dari cara mengaksesnya

Buat dua item fiktif dalam `rest-saya.mjs` di folder sesi. Mulai dari `Map` bernama `items` dan satu rute `app.get("/items", ...)`. Panggil `response.json({ items: [...items.values()] })`. Pasang satu rute detail `/items/:id`. `:id` adalah parameter rute. Periksa bentuk string dan bilangan bulat positif sebelum mencarinya. Untuk id benar yang absen, kembalikan 404. Untuk id salah bentuk, kembalikan 400. Uji keduanya agar kontrak tidak tertukar.

## Tutorial kecil — Baca JSON melalui middleware

Pasang `app.use(express.json({ limit: "4kb" }))` sebelum handler. Middleware membaca badan JSON dan mengatur `request.body`. Perlakukan badan sebagai data belum tepercaya. Setelah memeriksa `Content-Type`, validasi nama dan stok. Tambahkan POST yang menerima objek baru dan memberi 201 serta header `Location`. Baru setelah tes itu lulus, tambah PUT dan DELETE. PUT mengganti representasi item yang ada. DELETE yang sukses di contoh memberi 204 tanpa badan. Gunakan kesalahan yang konsisten dan jangan membeberkan stack.

## Tutorial kecil — Tambah penyaringan dan paginasi

Untuk daftar, baca `q`, `offset`, `limit` dan `sort`. Lakukan filter sebelum menghitung `total`, lalu tetapkan urutan stabil, kemudian ambil halaman. Uji query berulang atau angka yang keluar dari rentang. Mulai dari satu data sintetis dan tambah data dua item dengan nama terurut berbeda dari id.

Dari akar jalankan `npm ci --prefix 13-backend-engineering`, kemudian `node 13-backend-engineering/02-rest-dan-validasi/katalog.mjs`. Di terminal lain uji `curl -i http://127.0.0.1:3000/items`, lalu kirim data fiktif.

```sh
curl -i -H 'Content-Type: application/json' -d '{"name":"Map","stock":0}' http://127.0.0.1:3000/items
```

Prediksi 201, header Location, dan stok 0. Uji data `"0"` dalam kutip dan lihat 400. Baca catatan `413` untuk badan melampaui batas; layanan sungguhan perlu pertimbangan ukuran dan laju request sesuai Timeouts dan infrastruktur.

**Mandiri** · Buat API sesi pelatihan, dengan tiga field yang relevan, aturan sendiri, dan kontrak GET/POST/PUT/DELETE. Gunakan data lokal. Masukkan kasus body rusak, jenis salah, id salah, dan daftar kosong. Gunakan `node --test 13-backend-engineering/02-rest-dan-validasi/uji.test.mjs` untuk membandingkan hasil contoh. Selesai jika kamu dapat menelusuri body → middleware → validasi → perubahan → respons, serta menjelaskan kapan penyimpanan map di memori tidak cukup.

**Langkah berikutnya** · [13.03 — Pisahkan autentikasi dari izin](../03-sesi-dan-izin/TEORI.md).

**Rujukan** · [R25](../../.internal/research/REFERENSI.md#r25), [R30](../../.internal/research/REFERENSI.md#r30).
