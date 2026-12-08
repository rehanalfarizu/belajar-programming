# Pattern dari perubahan dan kegagalan yang teramati

**Tujuan** · Temukan masalah berulang pada layanan alokasi ruang dan pilih bentuk yang murah untuk diuji serta dipelihara. Pattern menamai hubungan antarkomponen dan konsekuensinya. Mulai dari [alur pemesanan dan kriteria SDLC](../../16-software-engineering/01-kebutuhan/SDLC.md#2-requirements-engineering-dan-bukti-terukur). Simpan baseline sebelum menambah perantara.

## 1. Creational · Pembuatan dan perakitan

| Pattern | Masalah dan implementasi | Alternatif, konsekuensi, dan tes |
| --- | --- | --- |
| Factory | Program CLI dan HTTP membentuk layanan dengan dependensi serupa. Fungsi `createAllocator(config)` memilih adapter yang didukung, memasang jam, lalu mengembalikan operasi. | Pembuatan langsung cukup untuk satu konfigurasi. Factory memusatkan perakitan, tetapi bisa menyembunyikan dependensi dan kondisi salah. Uji tiap konfigurasi resmi dan penolakan nama yang tidak didukung. |
| Builder | Fixture pemesanan memiliki banyak kombinasi valid dan atribut opsional. `requestBuilder().withSeats(2).withChannel('desk').build()` membuat nilai akhir setelah validasi. | Literal objek dan nilai default lebih mudah untuk tiga field. Builder menjelaskan tahapan, tetapi menambah state dan API. Uji field wajib hilang, dua hasil independen, dan perubahan nilai opsional. |

## 2. Structural · Menyambungkan bentuk yang berbeda

| Pattern | Masalah dan implementasi | Alternatif, konsekuensi, dan tes |
| --- | --- | --- |
| Adapter | Driver penyimpanan berkata `rowsUpdated` dan inti memakai `accepted/full`. Buat `tryReserve(request)` yang memetakan hasil driver ke kontrak inti dan menjaga batas transaksi. | Konversi lokal cukup untuk satu hasil sederhana. Adapter menjaga kosakata domain, dengan biaya mengelola pemetaan error. Jalankan suite kontrak pada penyimpanan memori serta penyimpanan sungguhan. |
| Facade | Entry point perlu menyiapkan input, mengonfirmasi, dan menampilkan status. Beri `confirmForDesk(form)` sebagai pintu yang merangkai operasi itu. | Pemanggilan langsung lebih mudah jika urutannya pendek dan hanya satu tempat. Facade mengurangi detail pemanggil, tetapi mudah membengkak. Uji urutan dan penghentian ketika konfirmasi gagal. |
| Decorator | Aplikasi perlu pencatatan durasi tanpa mengubah operasi bisnis. Bungkus dengan `recordDuration(allocate, measure)` dan pertahankan bentuk input, output, serta error. | Satu catatan di pemanggil cukup jika pengukuran digunakan sekali. Decorator dapat dirakit ulang, tetapi urutan beberapa wrapper memengaruhi hasil. Uji sukses dan penolakan, termasuk bahwa pengukuran terjadi satu kali. |

## 3. Behavioral · Variasi keputusan dan interaksi

| Pattern | Masalah dan implementasi | Alternatif, konsekuensi, dan tes |
| --- | --- | --- |
| Strategy | Harga hari kerja serta akhir pekan berbeda. Suntikkan `pricingPolicy(order)` ke perhitungan yang tetap melakukan validasi umum. | `if` dengan dua cabang stabil mudah dibaca. Strategy membantu ketika variasi bertambah secara mandiri. Uji kontrak yang sama pada tiap kebijakan dan penolakan input oleh fungsi inti. |
| Observer | Setelah konfirmasi, ringkasan dan penghitung lokal sama-sama perlu berubah. Simpan listener dan terbitkan `reserved` setelah hasil sah. Tentukan penanganan listener gagal serta pembersihan langganan. | Panggilan eksplisit lebih mudah ketika penerimanya satu. Observer melepas ketergantungan langsung, tetapi alur efek lebih sulit dilacak. Uji satu peristiwa, dua listener, pelepasan, dan kegagalan satu listener. Observer proses tunggal tidak memberi jaminan pengiriman antarproses. |
| Command | Konfirmasi dan pembatalan perlu dijadwalkan serta ditelusuri. Simpan objek seperti `{ type: 'confirm', requestId, seats }`, lalu dispatcher menyerahkan ke handler. | Panggilan fungsi cocok untuk tindakan langsung. Command membantu antrean dan audit, tetapi bentuk pesan perlu dikelola dan efek bisa terulang. Uji tipe asing, duplikat, dan penelusuran hasil. Pembatalan transaksi perlu aturan domain. |
| State | Tindakan sah berubah menurut fase `pending`, `confirmed`, atau `cancelled`. Nyatakan transisi yang diizinkan dan pusatkan perubahan. Gunakan object handler per keadaan bila tabel menjadi kompleks. | Kolom status dan tabel transisi kecil sudah cukup untuk banyak alur. Pattern membantu menaruh kewajiban dekat keadaan, tetapi menambah unit kode. Uji tiap transisi legal, transisi terlarang, dan keadaan setelah gagal. |

## 4. Architectural dan Data Access · Batas tanggung jawab

| Pattern | Masalah dan implementasi | Alternatif, konsekuensi, dan tes |
| --- | --- | --- |
| Dependency Injection | Aturan inti butuh jam dan penyimpanan yang dapat diganti. Entry point merakit `buildAllocation({ repository, now })`. | Fungsi hitung murni tidak perlu mekanisme perakitan. Parameter eksplisit memudahkan fake dan review. Container dapat menyembunyikan konfigurasi. Uji jam tetap dan masukan invalid tidak mencapai adapter. |
| MVC | UI reservasi memerlukan input, data, dan tampilan yang bisa berkembang. Controller menerima tindakan, Model mengelola data dan aturan, View menampilkan hasil. | Handler pendek dan template tunggal cukup untuk prototipe. Pembagian memudahkan tes, tetapi konvensi framework perlu dipahami. Uji alur form, keputusan domain, dan status yang tampil. |
| Repository | Domain menyebut reservasi berdasarkan ID permintaan tanpa mengetahui query. Beri operasi domain `findByRequestId` dan `tryReserve`. Pertahankan transaksi pada implementasi yang tepat. | Query terparameter langsung cocok untuk laporan kecil. Repository menjaga batas domain, tetapi API generik CRUD bisa menyamarkan kebutuhan. Uji ada, kosong, konflik, dan karakteristik transaksi. |
| Data Mapper | Data basis data menyimpan `remaining_seats` dan domain memakai `remaining`. Mapper menukar bentuk dan tipe pada batas. | Bentuk sama pada dua sisi bisa langsung dipakai. Mapper memisahkan skema dan domain, dengan biaya perawatan konversi. Uji baca dan tulis kembali, null, dan data lama. |

[Catalog of Patterns of Enterprise Application Architecture](https://martinfowler.com/eaaCatalog/).

## 5. Reliability · Batas waktu, ulang, dan penghentian sementara

### Timeout

Panggilan notifikasi yang diam dapat menahan pekerja dan memblokir permintaan lain. Tetapkan anggaran waktu keseluruhan serta batas per upaya. Gunakan sinyal pembatalan jika adapter mendukungnya. Periksa apakah kondisi timeout menghentikan pekerjaan jauh atau hanya menghentikan penantian pemanggil. Jika hasil operasi tulis belum diketahui, periksa status berdasarkan identitas sebelum mencoba lagi. Untuk perhitungan sinkron kecil dan deterministik, deadline jaringan tidak menambah nilai. Uji keberhasilan cepat, respons terlambat, pelepasan sumber daya, serta perubahan yang mungkin sudah terjadi.

### Retry

Ulangi kegagalan sementara yang telah diklasifikasikan, dengan jumlah upaya kecil dan anggaran waktu yang memadai. Gunakan backoff dan jitter saat banyak klien bisa mengulang serempak. Panggilan yang bisa mengubah data perlu kontrak idempotensi. Mulai dengan mengembalikan kegagalan atau membuat operator dapat memeriksa status. Retry menambah beban terutama jika setiap lapisan mengulang. Uji gagal sekali lalu sukses, penolakan bisnis langsung berhenti, dan batas upaya habis. Catat siapa yang memiliki retry.

### Circuit Breaker

Jika dependensi gagal terus, timeout dan retry di setiap permintaan dapat menambah antrean. Breaker dalam keadaan closed melewatkan panggilan dan menghitung kegagalan relevan. Saat ambang tercapai, keadaan open segera menolak atau memberi respons cadangan yang telah disepakati. Setelah jeda, half-open mengizinkan percobaan terbatas untuk memutuskan pemulihan. Satu timeout sering cukup untuk alat kecil bertrafik rendah. Breaker menambah keadaan, konfigurasi, dan pemantauan. Uji dengan jam virtual agar perpindahan tidak bergantung pada penundaan nyata. Periksa jumlah panggilan saat open dan hasil percobaan half-open. Bedakan penolakan bisnis dari kegagalan dependensi.

[Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/), [Circuit Breaker](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker).

### Jalankan tiga kondisi keandalan dengan fixture

Awali dari `await send(notification, signal)`. Catat bahwa kegagalan sementara pada bentuk ini langsung kembali ke pemanggil. Buka [kode pembanding](keandalan.mjs) dan [tes](uji-keandalan.test.mjs). Prediksi jumlah upaya pada kegagalan sementara, penolakan permanen, dan deadline habis. Dari akar akademi jalankan `node --test 18-software-architecture/03-keputusan-desain/uji-keandalan.test.mjs`.

Lacak `retryNotification` dari deadline keseluruhan sampai sinyal per upaya. Waktu 500 ms, 100 ms, 20 ms dan 40 ms merupakan angka fixture. Adapter menerima sinyal dan perlu mematuhinya saat menunggu I/O. Batas keseluruhan tetap berlaku saat jeda. Setiap upaya membawa ID pemberitahuan yang sama. Kontrak penerima harus memakai ID tersebut untuk mencegah pengiriman ganda apabila hasil tulis sudah tersimpan ketika respons hilang. Fixture memakai penantian yang disuntikkan agar pengujian tidak bergantung pada waktu nyata.

Lacak breaker dengan jam uji dari dua kegagalan sampai interval pemulihan. Angka generation mencegah hasil panggilan lama mengubah keadaan baru setelah circuit terbuka. Jika probe gagal sementara lagi, breaker memulai jeda baru. Uji perubahan itu pada salinan. Kedua fungsi dapat dipelajari satu per satu. Jika dirangkai, pilih apakah breaker menghitung upaya atau hasil satu notifikasi, lalu tulis tes untuk pilihan tersebut.

## 6. Praktikum terbimbing dan mandiri

Dari akar akademi, baca [alokasi](../01-batas-dan-adapter/alokasi.mjs) dan [proyeksi](../02-data-dan-kegagalan/proyeksi.mjs). Prediksi apakah masukan tidak valid mencapai adapter, dan apakah snapshot lama dapat menimpa data baru.

```sh
node --test 18-software-architecture/01-batas-dan-adapter/uji.test.mjs 18-software-architecture/02-data-dan-kegagalan/uji.test.mjs
```

Periksa `buildAllocation({ repository, now })`. Identifikasi API adapter, bentuk pesan, kapan waktu dibaca, dan tes yang dapat membuktikan masing-masing. Pada salinan sendiri, gunakan fake yang mencatat panggilan. Ulangi permintaan sukses yang sama dan telusuri mengapa sisa kursi bertahan. Pasangkan dengan proyeksi dan prediksi hasil jika snapshot versi 2 datang dua kali lalu versi 1.

**Mandiri** · Rancang peminjaman kamera yang hanya memiliki penyimpanan memori dan pengiriman notifikasi palsu. Tambahkan kebijakan durasi dan lapisan keandalan satu per satu. Jalankan baseline tanpa breaker. Catat latensi, jumlah upaya, dan status untuk sukses, gagal sementara sekali, serta gagal terus menggunakan jam atau transportasi fake. Periksa juga bahwa notifikasi ganda tidak menyebabkan dua peminjaman. Bandingkan dua pattern pilihanmu dengan fungsi langsung. Masukkan alasan penggunaan serta indikator untuk mencabut pattern di [catatan keputusan](../../.internal/templates/KEPUTUSAN-DESAIN.md).

**Selesai jika** kamu dapat menunjukkan perilaku awal, penyebab pattern dibutuhkan, biaya tambahan, tes yang menangkap kegagalan, dan satu situasi tempat alternatif yang lebih kecil cukup. Kembali ke [keputusan arsitektur](TEORI.md) untuk mempertimbangkan batas deployment.
