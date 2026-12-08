# 13.01 — Layani permintaan HTTP, lalu bandingkan Express

**Prasyarat** · [Modul JavaScript](../../05-javascript-lanjutan/01-batas-modul/TEORI.md), [error](../../05-javascript-lanjutan/03-penanganan-error/TEORI.md), [Promise](../../05-javascript-lanjutan/05-promise-dan-await/TEORI.md), dan dasar alamat, port, serta metode HTTP di bawah. Lab ini berada di jalur backend. Lanjutan Git dan deployment memiliki prasyaratnya sendiri.

**Buka pertama** · [01 — Ikuti satu request](01-client-dan-http.md). Ketik [server HTTP minimum](02-server-minimum.md) sebelum membaca dua pembanding Node dan Express di bawah.

## Mulai dari HTTP tanpa framework

HTTP membawa permintaan berisi metode, target, header, dan kadang badan. Respons membawa status, header, dan mungkin badan. Server dalam lab mendengarkan pada alamat loopback `127.0.0.1`, yang hanya digunakan untuk berkomunikasi di mesin ini. Port `3000` membantu klien memilih layanan. `GET` membaca representasi satu sumber. `HEAD` meminta header yang relevan tanpa badan. Status 200 berarti berhasil, 404 berarti rute absen, dan 405 berarti metode ditolak untuk rute yang ada. Header `Allow` mencantumkan metode yang diterima.

Baca [server node:http](native.mjs). `createServer(callback)` mendaftarkan fungsi untuk setiap permintaan. `request.url.split('?', 1)` memisahkan path dari query pada target relatif yang dipakai lab. `response.writeHead(200)` mengatur status dan mengirim header. `JSON.stringify` mengubah object ke string JSON. `response.end(text)` mengakhiri respons. `return` mencegah fungsi jatuh ke cabang berikutnya setelah respons dikirim.

| Permintaan | Jalur keputusan | Hasil |
| --- | --- | --- |
| GET /status?lang=id | Path /status → metode sah | 200, `{"status":"siap"}` |
| HEAD /status | Path /status → metode sah | 200, header tanpa badan |
| POST /status | Path /status → metode tidak sah | 405, header `Allow` |
| GET /status/ | Beda path | 404, pesan rute |

Prediksi hasil untuk `GET /STATUS`. Jalankan contoh bawaan dari akar repositori.

```sh
node 13-backend-engineering/01-http-dan-express/native.mjs
```

Di terminal kedua jalankan `curl -i http://127.0.0.1:3000/status`, `curl -I http://127.0.0.1:3000/status`, dan `curl -i -X POST http://127.0.0.1:3000/status`. Cocokkan baris status, header, dan badan dengan tabel. Akhiri server dengan Control+C sebelum menjalankan contoh kedua. Jika port sudah dipakai, pilih port lokal kosong dan sesuaikan command klien. Tes otomatis memilih port sendiri.

## Pindahkan kontrak yang sama ke Express

Express adalah framework web untuk Node. Ia mengatur pencocokan rute dan urutan middleware. Node tetap menyediakan transport HTTP. Dalam [modul Express](express.mjs), `express()` menghasilkan aplikasi yang dapat menerima permintaan Node. `app.get(path, handler)` mendaftarkan penerima GET dan mendukung HEAD untuk rute ini. `app.all(path, handler)` menangani metode yang tersisa untuk path yang dikenal. `app.use(handler)` terakhir menerima yang tidak tertangani. `.status(...).json(...)` menggabungkan pengaturan status, serialisasi, dan pengakhiran respons. `strict routing` dan `case sensitive routing` menyamakan batas path dua contoh.

Urutan pemasangan middleware penting. Middleware yang menyelesaikan respons mengakhiri jalur untuk permintaan itu. Middleware yang melanjutkan pemrosesan memanggil `next()`. Aplikasi tidak menyimpan state mutable di antara request. Data bergerak dari request ke handler, lalu ke respons. Pada fitur yang memakai I/O, tunggu nilai sebelum mengirim respons. Express 5 meneruskan penolakan dari handler yang mengembalikan Promise ke jalur penanganan error. Middleware error dengan parameter `(error, request, response, next)` dapat mengubahnya menjadi respons umum. Pisahkan rincian diagnosis dari pesan klien.

Berkas `package.json` dan `package-lock.json` ada di folder lab. Versi Express yang digunakan adalah 5.3.0. `express.mjs` adalah entry point contoh, `latihan.mjs` adalah kode pelajar, dan `kontrak.mjs` memuat pengujian perilaku yang dipakai dua implementasi.

```sh
npm ci --prefix 13-backend-engineering/01-http-dan-express
npm run test:baseline --prefix 13-backend-engineering/01-http-dan-express
node 13-backend-engineering/01-http-dan-express/express.mjs
```

Ulangi permintaan terminal. Tuliskan bagian yang ditangani Express. Header tambahan bisa berbeda. Kontrak yang diuji meliputi status, JSON dan header yang diperlukan.

## Telusuri satu permintaan di dua implementasi

Mulai dengan server HTTP bawaan. Catat method, target, tipe media, status dan badan respons. Server membaca path dan memilih handler. Di Express, router menyediakan pencocokan method serta pola path, dan middleware memberi tahap pemrosesan bersama. Prinsip permintaan serta respons tetap sama. Jalankan tes baseline pada dua implementasi dan buat tabel perilaku sebelum menambah fitur.

Middleware bisa meneruskan kontrol dengan `next()`, mengakhiri respons, atau menyerahkan kegagalan ke penangan error. Urutan pemasangan menentukan handler mana yang melihat data setelah parsing. Pada salinan, pindahkan parser ke bawah rute yang mengandalkannya dan lihat gejala. Pulihkan urutannya, lalu uji status, `Content-Type`, dan JSON aktual. [Express · Using middleware](https://expressjs.com/en/guide/using-middleware/).

## Praktik terbimbing dan latihan mandiri

Coba tambahkan rute `GET /waktu` di file percobaan dengan respons fiktif tetap. Prediksi default saat rute itu didaftarkan sebelum atau sesudah middleware 404. Verifikasi dan simpan penjelasan. Pertahankan percobaan di salinanmu.

Isi [starter](latihan.mjs) untuk memenuhi tabel kontrak. Gunakan entry point ekspor `createApp` agar tes dapat memilih port. Nilai `status` harus `"siap"`. Gunakan `"Rute tidak ditemukan"` untuk 404 dan `"Metode tidak didukung"` untuk 405, masing-masing di field `error`. Uji jalur query, HEAD, salah metode, dan pengejaan rute yang berbeda.

```sh
npm test --prefix 13-backend-engineering/01-http-dan-express
```

Tes starter akan gagal sampai rute ditulis. Jalankan [debugging](debug.mjs) dengan Node, lalu kirim GET ke /status. Gunakan breakpoint pada dua handler. Buktikan handler yang menyelesaikan respons lebih dulu, perbaiki urutannya, dan cek kembali 200 dan 404. Jika menerima `EADDRINUSE`, hentikan dahulu contoh yang sedang berjalan dan ulangi.

## Ukur dan putuskan

Satu rute kecil bisa dilayani oleh `node:http`. Express berguna jika middleware dan pola rute mulai berulang. Dependensi tambahan menambah biaya upgrade dan tinjauan keamanan. Ukur latency dan error pada kontrak yang sama sebelum menyimpulkan dampak performa. Pemisahan aturan domain baru berguna ketika handler yang bisa diuji terpisah mulai tumbuh.

Untuk deployment, lab ini tetap pada loopback. Saat sebuah layanan sungguhan dipasang, putuskan alamat bind, TLS, proxy, health check, timeout, batas payload, validasi input, konfigurasi log, dan pembatasan izin. Jalankan ulang kontrak respons dalam pipeline. Pada latihan ini, payload status memakai data tetap. Hindari menambahkan konfigurasi rahasia atau isi file ke pesan error.

**Bukti penguasaan** · Tunjukkan tes, urutkan langkah request ke respons, jelaskan bug middleware, buat satu variasi tanpa melihat contoh, dan pilih Node bawaan atau Express untuk kasus nyata yang berbeda. Gunakan [jurnal](../../30-progres-belajar/JURNAL.md) dan hubungkan keputusan dengan [Proyek B](../../.internal/PETA-PROYEK.md).

**Rujukan** · [R25](../../.internal/research/REFERENSI.md#r25), [R30](../../.internal/research/REFERENSI.md#r30), [R19](../../.internal/research/REFERENSI.md#r19), [R79](../../.internal/research/REFERENSI.md#r79), [R83](../../.internal/research/REFERENSI.md#r83).

**Langkah berikutnya** · [13.02 — Bangun REST](../02-rest-dan-validasi/TEORI.md).
