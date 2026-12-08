# Prinsip pemrograman melalui refactoring yang teruji

**Tujuan** · Pilih prinsip berdasarkan bukti perubahan yang berulang, asumsi yang rusak, atau risiko yang dapat diperiksa. Gunakan [praktikum laporan stok](TEORI.md) untuk menyimpan perilaku awal. Jalankan tes regresi setiap selesai memindahkan satu aturan. Potongan di bawah membandingkan bentuk kode. Simpan percobaan pada salinan pelajar dan lengkapi data serta dependensi yang disebut sebelum menjalankan kode.

## Alur kerja untuk setiap prinsip

Baca kasus, tentukan kontrak, prediksi kelemahan kode awal, lalu kecilkan perbaikan menjadi satu langkah yang bisa diuji. Catat input, keluaran, efek yang diizinkan, dan satu kasus yang membedakan kedua rancangan. Setelah contoh terbimbing, kerjakan variasi dari file kosong. Tunjukkan hasil test dan jelaskan kapan kamu akan mempertahankan rancangan yang paling sederhana.

## 1. Kesederhanaan dan waktu melakukan perubahan

### KISS · Keep It Simple

Pembaca harus dapat menelusuri satu aturan kursi tanpa mengikuti perantara yang tidak menambahkan keputusan. Sebelum, `const allowed = runPipeline(makeCapacityContext(seats, count), [positiveRule, roomRule])` menyembunyikan dua kondisi pada sistem aturan generik. Untuk dua kondisi tetap dan input bilangan bulat yang sudah divalidasi, sesudahnya cukup `const allowed = count > 0 && count <= seats`. Uji 0, tepat sebesar kapasitas, dan satu di atasnya. Coba tambahkan pesan penolakan per sebab pada salinan sendiri. Pertimbangkan fungsi bernama jika kondisi mulai diulang atau memerlukan arti yang bisa dijelaskan. Pipeline masuk akal jika aturan dipilih dinamis dan kebutuhan itu sudah terbukti.

### DRY · Don't Repeat Yourself

Duplikasi yang berbahaya adalah satu pengetahuan yang punya beberapa pemilik. Sebelum, UI memakai `count <= available` dan operator menulis cek kapasitas sendiri. Pada perubahan batas, satu salinan dapat berubah sendiri. Buat `canReserve(count, available)` untuk keduanya dan jalankan tes batas lewat dua pemanggil. Pada latihan mandiri, bandingkan batas reservasi dengan batas pengembalian perangkat. Nilai yang kebetulan serupa boleh terpisah bila keduanya berubah oleh keputusan orang berbeda. Pemakaian ulang mempunyai biaya berupa dependensi yang kini harus dijaga bersama.

### YAGNI · You Aren't Gonna Need It

Permintaan sekarang hanya ekspor CSV. Sebelum, `exporters = { csv, xml, pdf }` membuat tim memikirkan konfigurasi dan dukungan tiga format. Sesudah, panggil `toCsv(rows)` untuk satu kebutuhan yang diterima. Uji header, baris kosong, dan pengutipan koma pada keluaran. Dalam variasi mandiri, rancang bagaimana format kedua masuk ketika pengguna benar-benar meminta JSON. Tunda produksi fitur spekulatif. Sisakan waktu bagi kebutuhan risiko tinggi yang sudah diketahui, seperti ekspor yang bisa dibaca setelah pemulihan.

### Hindari optimasi prematur

Sebelum, `const byId = new Map(rows.map(row => [row.id, row])); return byId.get(id)` membentuk indeks baru hanya untuk satu pencarian. Untuk satu pencarian, bandingkan dengan `return rows.find(row => row.id === id)` pada data dengan ID unik. Uji ID pertama, terakhir, dan absen. Ukur waktu dan penggunaan memori untuk satu pencarian serta seribu pencarian pada data yang sama. Bangun indeks sekali bila jumlah pencarian dan ukuran data membenarkan biaya, dan tentukan cara memperbaruinya. Dalam karya mandiri, ukur dua ukuran input dan catat penggunaan data sebenarnya sebelum mengubah struktur.

### Hindari abstraksi prematur

Sebelum, `applyRule(value, operation, defaultValue, transform, options)` menyatukan pajak dan batas kursi karena keduanya punya `if`. Aturan pajak dan kapasitas memiliki kosakata dan pemilik yang berbeda. Sesudah, tulis `calculateTax(invoice)` dan `canReserve(count, seats)` dengan kontrak sendiri. Simulasikan perubahan tarif dan jalankan tes kapasitas. Penambahan satu langkah bersama pantas ketika variasi berulang punya sumbu yang bisa dinamai, seperti format keluaran. Pada kasus mandiri, temukan dua fungsi mirip lalu sebutkan perubahan yang mengharuskan keduanya bergerak bersama sebelum menyatukannya.

## 2. SOLID · Lima pertanyaan tentang perubahan dan batas

SOLID merangkum lima prinsip yang menilai arah perubahan dan kewajiban pemanggil. Mulai dari masalah yang bisa diperlihatkan. Fungsi, modul, dan objek semua dapat menyediakan batas yang relevan. Biaya perantara dibayar saat pembaca menelusuri dan menguji perubahan. [Design Principles and Design Patterns](https://objectmentor.com/resources/articles/Principles_and_Patterns.pdf).

### SRP · Single Responsibility Principle

Unit yang baik memiliki tanggung jawab yang berubah karena satu kepentingan yang selaras. Sebelum, `report(stock)` memilih stok rendah, membangun teks, lalu mencetak. Tim gudang dapat mengubah ambang dan tim operasional dapat mengubah keluaran secara terpisah. Pindahkan ke `const rows = selectLowStock(stock, threshold)`, lalu `output(formatReport(rows))` pada entry point. Uji pilihan inklusif dan cek teks lengkap termasuk urutan. Dalam praktikum mandiri, ubah format dari teks menjadi CSV tanpa mengganti seleksi. Pisahkan berdasarkan alasan perubahan dan tetap dekatkan operasi kecil yang selalu berubah bersama. Pemisahan menambah parameter, nama, dan berkas yang harus dirawat.

### OCP · Open/Closed Principle

Ketika variasi mengikuti kontrak stabil, tambahkan perilaku tanpa mengubah aturan inti. Sebelum, `quote(order)` diubah setiap kali cabang format tarif ditambahkan. Jika dua kebijakan nyata telah disetujui, gunakan `quote(order, pricingPolicy)` dan panggil `pricingPolicy(order)` sesudah validasi. Uji bahwa tarif dua kebijakan mengubah jumlah uang dan keduanya tetap menolak jumlah nol. Dalam tugas mandiri, tambahkan tarif akhir pekan tanpa mengulang validasi. Satu `switch` sering lebih jelas ketika pilihan tertutup dan jarang berubah. Antarmuka ekstensi menjadi janji yang lebih sulit diganti ketika pemanggil sudah mengandalkannya.

### LSP · Liskov Substitution Principle

Pengganti harus mematuhi kontrak yang membuat pemanggil lama tetap benar. Jika `save(item)` menerima semua item valid dengan stok nol dan mengembalikan ID, adapter pengganti yang menjalankan `if (item.stock === 0) throw new Error('stok kosong')` memperkuat syarat dan merusak penggantian. Sesudah, samakan domain input dan hasil atau beri nama kontrak baru ketika kebutuhan memang berbeda. Jalankan suite kontrak yang sama pada penyimpanan memori dan satu adapter lain, termasuk kasus nol dan kegagalan teramati. Untuk tugas mandiri, tambahkan tes yang menangkap adapter mengembalikan objek ketika pemanggil perlu string. Suite bersama menambah pekerjaan tetapi menjadi bukti ketika substitusi dibutuhkan. [A Behavioral Notion of Subtyping](https://research.ibm.com/publications/a-behavioral-notion-of-subtyping).

### ISP · Interface Segregation Principle

Pemanggil sebaiknya terikat pada operasi yang benar-benar dipakai. Sebelum, `renderPublicSchedule(adminStore)` menerima objek yang memiliki baca, tulis, hapus, dan ekspor. Sesudah, `renderPublicSchedule({ listPublicSessions })` menyatakan kemampuan yang dibutuhkan. Uji dengan fake yang memiliki satu metode dan dengan data kosong. Dalam variasi, buat jalur admin yang meminta kemampuan tulis tanpa membawa kebutuhan itu ke jalur publik. Potong antarmuka ketika kelompok pemanggil memiliki kebutuhan berbeda. Pecahan terlalu kecil dapat menyulitkan pembaca mengetahui kemampuan apa saja yang harus dirangkai. Hak akses nyata tetap harus diberlakukan pada batas tepercaya.

### DIP · Dependency Inversion Principle

Aturan tingkat tinggi mendefinisikan kebutuhan terhadap data, dan adapter menyesuaikannya. Sebelum, `import { pool } from './postgres.mjs'` di inti kutipan mengikat aturan pada driver. Sesudah, entry point merakit `createReservationService({ reservations })` dan service memanggil kontrak domain seperti `reservations.saveIfSeatsAvailable(request)`. Uji dengan fake deterministik dan uji kontrak sebenarnya di adapter. Fake yang tidak memiliki transaksi tidak dapat membuktikan konkurensi PostgreSQL. Dalam latihan mandiri, gambarkan arah import sebelum dan sesudah mengganti adapter. Terapkan ketika kebijakan perlu bebas dari vendor atau bisa diuji terpisah. Fungsi hitung murni tidak membutuhkan factory layanan atau wadah dependency injection.

## Praktikum kecil — Jalankan satu kontrak untuk dua adapter

Buka [uji kontrak adapter](uji-kontrak-adapter.test.mjs). Fungsi `describeStock` hanya bergantung pada kontrak `read(id)`, yaitu record berisi stok untuk barang yang ada atau `null` ketika absen. Prediksi hasil ketika stok 0 dan ketika ID belum dikenal. Jalankan dari akar akademi.

```sh
node --test 16-software-engineering/02-refactoring/uji-kontrak-adapter.test.mjs
```

Telusuri pemanggilan pada adapter daftar dan adapter Map. Satu suite dipakai kembali sehingga syarat pengganti dapat diperiksa. Kontrol diagnosis sengaja menjalankan adapter yang salah di dalam `assert.throws`. Tes kontrol lulus ketika pelanggaran kontrak terdeteksi. Pada salinan, lepaskan `assert.throws` dan lihat kegagalan aslinya, lalu perbaiki adapter agar data nol tetap tersedia.

**Mandiri** · Buat bentuk adapter yang membaca katalog kamera. Tetapkan arti ID absen dan jumlah nol, lalu buat dua implementasi termasuk satu fake. Tulis satu penyangkal yang menangkap pengganti dengan kontrak berbeda dan jelaskan kapan adapter tambahan sepadan dengan usaha pemeliharaannya.

## 3. Hubungan antarkomponen dan data

### Separation of Concerns

Alasan untuk memisah dapat berasal dari jenis masalah. Sebelum, `submit(form)` parsing string, menghitung biaya, menulis data, dan membangun HTML. Sesudah, adapter form mengubah input, `quote(request)` menangani aturan, dan renderer menangani tampilan. Uji input `"2"` pada batas konversi dan objek angka pada aturan. Pada latihan mandiri, tambah entry point CLI yang memakai aturan sama. Pecah ketika batas mengurangi propagasi perubahan. Untuk satu fungsi tanpa I/O, pemisahan beberapa lapisan menambah perjalanan antarberkas.

### High Cohesion

Unit kohesif berisi operasi yang berbagi tujuan dan pengetahuan. Sebelum, `utils.mjs` menampung pengujian kapasitas, formatter harga, parsing token, dan tanggal. Sesudah, `capacity.mjs` mengelompokkan aturan kapasitas yang berhubungan. Uji jika perubahan batas hanya membutuhkan satu bagian domain. Pada latihan, petakan kegunaan tiga fungsi dan pindahkan yang berbagi istilah, lalu minta pembaca mencari pemilik aturan. Kohesi bukan alasan membentuk berkas satu fungsi untuk setiap baris operasi.

### Low Coupling

Kurangi banyaknya detail satu bagian yang harus diketahui bagian lain. Sebelum, handler membaca `store.driver.sessions.cache.get(id).row.remaining`. Sesudah, panggil `store.remainingSeats(id)` dan dokumentasikan hasil ketika ID absen. Dengan adapter kedua, jalankan kasus ada dan absen tanpa menyentuh handler. Pada variasi mandiri, ubah menyimpan dari array ke Map dan cek jumlah berkas yang perlu berubah. Tambahan antarmuka memberi stabilitas saat penyimpanan benar-benar berubah. Akses langsung di dalam satu unit kecil sering lebih murah.

### Encapsulation

Lindungi invarian dengan membatasi cara keadaan diubah. Sebelum, `reservation.remaining -= count` dapat dipanggil dari mana saja dan menjadi negatif. Sesudah, `room.reserve(count)` memeriksa ketersediaan sebelum memperbarui field privat dan menyediakan getter baca. Uji permintaan melebihi sisa serta ulangi pada batas nol. Dalam tugas mandiri, rancang pembatalan yang hanya dapat terjadi sekali. Enkapsulasi proses tunggal melindungi keadaan lokal. Penyimpanan bersama antarproses juga memerlukan pembatasan pada basis data.

### Abstraction

Abstraksi memberi pemanggil model yang berguna sambil menyembunyikan rincian yang boleh berubah. Sebelum, semua layar mengetahui nama kolom database serta cara konversi. Sesudah, `loadSchedule(day)` mengembalikan slot dengan bentuk yang beristilah domain. Uji bentuk hasil dan hari tanpa slot. Pada tugas mandiri, jelaskan apakah urutan adalah jaminan atau kebetulan implementasi. Abstraksi memusatkan pengetahuan dengan biaya kontrak. Terlalu banyak perantara membuat maksud sulit ditelusuri.

### Composition over Inheritance

Susun kemampuan yang bervariasi secara terpisah bila hubungan substitusi tidak langsung. Sebelum, `class AuditedWeekendNotifier extends WeekendNotifier` menggabungkan waktu, transportasi, dan audit lewat rantai kelas. Sesudah, `withAudit(makeNotifier({ transport, schedule }), record)` menyusun tiga tanggung jawab. Uji pemberitahuan akhir pekan dan rekaman keberhasilan secara terpisah, lalu uji kombinasi. Dalam tugas mandiri, ganti transportasi dengan fake. Pewarisan masih berfungsi ketika tipe pengganti memenuhi kontrak induk dan relasinya stabil. Komposisi menambah tahap perakitan.

### Law of Demeter

Panggil kolaborator dekat dan batasi pengetahuan tentang jaringan objek. Sebelum, `booking.user.profile.contacts.email.address` membuat booking tahu struktur kontak internal. Jika kebutuhan berulang, gunakan `booking.contactAddress()` dan uji kasus alamat opsional. Dalam praktikum mandiri, ubah bentuk kontak tanpa mengubah pemanggil. Akses properti pada data transfer yang kontraknya memang berupa struktur terbuka dapat terbaca langsung. Menambahkan metode pass-through pada seluruh rantai juga bisa menambah beban.

### Single Source of Truth

Pilih satu pemilik nilai yang berwenang untuk keputusan. Sebelum, UI menulis kapasitas ke cache dan ke basis data secara independen. Sesudah, `reservations.confirm(request)` mengurangi kapasitas dalam penyimpanan otoritatif, lalu tampilan memuat proyeksi. Uji gagal memperbarui tampilan setelah commit dan pastikan pemuatan ulang mengikuti hasil tersimpan. Pada latihan, tulis cara mengukur usia cache. Salinan tetap berguna jika masa berlaku dan rekonsiliasinya terdokumentasi. Sumber tunggal juga perlu dirancang terhadap gangguan.

## 4. Kejelasan kontrak dan kegagalan

### Principle of Least Astonishment

Nama dan bentuk API memberi harapan terhadap efeknya. Sebelum, `getTotal(order)` juga menyimpan pesanan. Sesudah, `calculateTotal(order)` menghitung, dan `saveOrder(order)` dipanggil secara eksplisit. Gunakan fake untuk memeriksa penghitung penulisan tetap nol pada perhitungan. Dalam variasi mandiri, beri nama layanan yang membuka transaksi dan jelaskan satu efeknya. Konvensi harus mengikuti konteks bahasa serta tim. Perubahan nama API publik memerlukan transisi.

### Fail Fast

Temukan keadaan tidak sah dekat dengan sumbernya sebelum efek lain berjalan. Sebelum, `loadRows(config.dataFile)` mulai suatu pekerjaan panjang sebelum mengetahui zona waktu wajib absen. Sesudah, panggil `validateConfig(config)` saat startup dan beri pesan kesalahan yang bisa ditindaklanjuti. Uji konfigurasi absen, nilai salah, dan valid. Pada latihan, bedakan kegagalan konfigurasi dari input satu baris yang bisa dilaporkan lalu dilanjutkan. Menghentikan proses terlalu cepat untuk kesalahan per-record bisa membuang hasil sah.

### Defensive Programming

Validasi asumsi yang berada di luar kendali komponen dan rencanakan kegagalan yang mungkin. Sebelum, `body.count * fee` diam-diam mengonversi jenis input. Sesudah, periksa bentuk input pada batas API, beri respons validasi, dan teruskan angka yang sudah memenuhi kontrak. Uji string, nol, bilangan tidak aman, dan masukan valid. Dalam tugas mandiri, buat kontrak untuk input yang terlalu besar serta catat hasil yang boleh dilihat pengguna. Pengulangan validasi identik di setiap fungsi meningkatkan biaya pemeliharaan. Putuskan di mana data dapat dipercaya dan apa yang harus diperiksa kembali.

### Explicit over Implicit

Nyatakan masukan yang mengubah hasil. Sebelum, `getReport()` bergantung pada zona waktu proses dan tanggal mesin. Sesudah, `getReport({ date, timeZone })` mengungkap kebijakan dan bisa dipanggil dengan tanggal tetap. Uji waktu dekat pergantian hari. Dalam tugas mandiri, pindahkan satu variabel global ke parameter dan cek dua pemanggil. Default berguna bila stabil, terdokumentasi, dan bisa ditimpa. Parameter tambahan juga menambah tanggung jawab entry point.

### Idempotency

Pengulangan operasi dengan identitas dan isi yang sama harus memiliki efek yang telah disepakati, biasanya satu perubahan domain. Sebelum, `saveOrder(request)` menambah baris setelah tiap klik ulang. Sesudah, `saveOrReadByKey(request.key, request)` menyimpan hasil dan kunci secara atomik serta menolak pemakaian kunci untuk isi yang berbeda. Uji sukses dengan respons pertama hilang, pengulangan, isi berbeda, dan dua permintaan serentak pada penyimpanan latihan. Dalam karya mandiri, jelaskan masa berlaku kunci dan bagaimana pemanggil mengetahui status. Menjaga kunci menambah data dan kewajiban pemeliharaan. Pembacaan murni bisa diulang tanpa mekanisme deduplikasi.

## 5. Risiko dan perubahan kecil

### Secure by Design

Tentukan batas kepercayaan dan otorisasi sebelum menetapkan API. Sebelum, `remove(id)` mengandalkan bahwa tombol hapus hanya tampil pada UI petugas. Sesudah, `remove(actor, id)` meminta keputusan izin pada layanan tepercaya sebelum memanggil adapter. Uji dua peran serta kepemilikan data menggunakan fixture. Pada tugas mandiri, gambar alur permintaan dan daftar aset yang perlu dilindungi. Ukuran perlindungan mengikuti ancaman; kontrol yang berlaku di layanan perlu diuji walau UI juga menyembunyikan tindakan.

### Privacy by Design

Kurangi data pribadi sejak merancang tujuan dan aliran informasi. Sebelum, `logger.info({ requestBody })` menyalin isi pemesanan ke log. Sesudah, `logger.info({ requestId, outcome })` menyimpan kejadian yang cukup untuk diagnosis latihan. Uji payload sintetis dengan email dan pastikan log yang tertangkap tidak berisi nilainya. Dalam tugas mandiri, buat aliran data, kebijakan retensi per penyimpanan, dan fixture yang membuktikan penghapusan. Detail diagnosis mungkin berkurang. Jelaskan kebutuhan sebelum menyimpan informasi tambahan dan tentukan cara melindunginya.

### Least Privilege

Beri aktor serta komponen kemampuan sebagaimana kebutuhannya. Sebelum, pembaca jadwal memakai koneksi admin dengan semua operasi. Sesudah, `makeScheduleReader(readOnlyConnection)` memakai peran basis data yang hanya boleh membaca objek yang diperlukan. Jalankan uji baca yang sukses dan uji tulis yang ditolak di basis data latihan dengan peran itu. Dalam variasi mandiri, daftarkan akses petugas dan rencana pencabutan. Peran tambahan perlu rotasi dan dokumentasi. Gunakan pemisahan yang sepadan dengan batas akses yang benar-benar dipakai.

### Boy Scout Rule

Perbaiki satu masalah kecil yang kamu temui saat mengerjakan area yang sama dan perilakunya terlindungi. Sebelum, handler yang sedang diuji memakai `if (n < 3)` dengan angka tanpa nama. Sesudah, pindahkan nama nilai ke `minimumGroupSize` dan pertahankan ekspresi serta output. Jalankan tes sebelum dan sesudah dan tunjukkan perubahan pada review. Dalam latihan, pilih satu perbaikan lokal dan satu pekerjaan besar yang perlu ditangani tersendiri. Laju perubahan membaik jika perbaikan kecil bisa ditinjau. Perubahan luas di tengah insiden dapat mengaburkan pemulihan.

## Praktikum akhir — Buktikan alasan refactoring

1. Kerjakan ulang Proyek F dari baseline. Pilih dua prinsip yang menyelesaikan masalah berbeda. Untuk setiap pilihan, salin potongan kode awal, tulis dugaan kelemahan, dan simpan satu tes terkait.
2. Lakukan satu transformasi per perubahan. Jalankan `node --test 16-software-engineering/proyek-refactoring/laporan.test.mjs` untuk baseline, lalu jalankan tes yang sama pada salinan dengan import diarahkan ke hasil kerja sendiri.
3. Pindahkan prinsip yang sama ke satu program yang berbeda dengan masukan, risiko, dan cara menguji yang baru. Tuliskan kasus yang akan membuatmu memilih rancangan lebih sederhana.
4. Nilai hasil dengan lima bukti. Kontrak awal tetap terjaga, contoh sebelum dan sesudah dapat ditelusuri, perbaikan menjawab masalah yang teramati, biaya tambahan dapat dijelaskan, dan praktik mandiri memperlihatkan penerapan prinsip tanpa mengikuti langkah contoh.

Lanjutkan [review dan kompatibilitas](../03-review/TEORI.md) dengan diff serta tes tersebut.
