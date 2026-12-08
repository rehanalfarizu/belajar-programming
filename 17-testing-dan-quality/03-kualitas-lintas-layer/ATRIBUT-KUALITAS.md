# Atribut kualitas yang bisa dibuktikan

**Tujuan** · Turunkan bukti penerimaan dari risiko pada satu layanan. Gunakan [reservasi ruang](../../16-software-engineering/01-kebutuhan/SDLC.md) sebagai kasus pembanding. Atribut menjelaskan sifat sistem dalam suatu kondisi. Menyebut layanan “cepat” belum memberi tahu ukuran input, batas waktu, dan cara mengukur. Tulis pelaku, pemicu, lingkungan, bagian yang terpengaruh, respons, dan ukuran keberhasilan. Untuk sasaran berikut, semua angka adalah contoh latihan.

## Penelusuran terbimbing — Satu aturan, beberapa risiko

Dua orang memesan kursi terakhir hampir bersamaan. **Correctness** meminta satu konfirmasi sah. **Reliability** meminta pengulangan permintaan setelah koneksi putus menghasilkan ID yang sama. **Availability** menilai berapa waktu layanan bisa digunakan, termasuk periode ketika penyimpanan gagal. **Observability** menilai apakah operator bisa menjelaskan kejadian memakai bukti. Keempatnya memerlukan pengamatan berbeda walaupun satu skenario memicunya.

Prediksi hasil kasus batas sebelum menjalankan `node --test 16-software-engineering/01-kebutuhan/uji.test.mjs` dari akar akademi. Angka pada fixture membuktikan aturan kutipan di unit. Setelah itu rancang tes integrasi dua transaksi dengan basis data latihan. Tulis data awal, dua tindakan, dan keadaan akhir. Bandingkan dengan tes beban yang menilai waktu respons. Keduanya memiliki tujuan dan kondisi pengujian berbeda.

## Ubah risiko menjadi bukti

| Atribut | Makna dan risiko pada reservasi | Kriteria dan cara memeriksa |
| --- | --- | --- |
| Correctness | Hasil memenuhi aturan domain, termasuk batas. Dua konfirmasi untuk kursi terakhir melanggar aturan. | Tepat pada kapasitas diterima. Konfirmasi serentak menyisakan nol dan menghasilkan satu ID pada basis data latihan. |
| Readability | Pembaca bisa menemukan dan menjelaskan maksud kode. Nama samar menyembunyikan unit dan batas. | Minta pembaca sebaya menemukan batas serta mata uang tanpa bantuan dan menunjukkannya pada review. |
| Maintainability | Tim bisa mengubah aturan dengan risiko dan upaya yang dapat diperkirakan. Salinan aturan mudah menyimpang. | Tambah biaya sesi tanpa mengubah cara menyimpan reservasi. Bandingkan jumlah tempat yang mengandung aturan dan uji regresi. |
| Testability | Perilaku dapat dipicu dan diamati dengan masukan, waktu dan data yang terkendali. Waktu nyata dapat membuat tes berubah-ubah. | Suntikkan jam tetap untuk menciptakan waktu tepat sebelum dan sesudah tutup. Ulangi tes dan cek hasil yang sama. |
| Security | Sistem menjaga akses dan integritas sesuai model ancaman. Relawan tanpa hak dapat mencoba membaca jadwal privat. | Uji dua peran sintetis pada aplikasi sendiri dan buktikan keputusan izin serta log yang semestinya. |
| Privacy | Pengumpulan, pemakaian, retensi, dan penghapusan data pribadi sesuai tujuan. Log dapat menyebarkan data di luar kebutuhan. | Periksa payload dan log sintetis untuk kolom yang dilarang. Uji kedaluwarsa data di penyimpanan latihan. |
| Performance | Kemampuan memakai waktu dan sumber daya pada satu kondisi beban. Ekor distribusi latensi dapat panjang. | Pada 100 permintaan staging yang disepakati, laporkan persentil ke-95, error, perangkat, dan ukuran data. |
| Scalability | Perubahan hasil ketika beban dan kapasitas sumber daya tumbuh. Menambah pekerja dapat membebani basis data. | Gunakan dua ukuran dataset dan dua tingkat konkurensi. Catat throughput, latensi, koneksi, serta sumber daya per percobaan. |
| Reliability | Perilaku tetap dapat diandalkan sepanjang waktu dan kegagalan yang diasumsikan. Percobaan ulang bisa memesan dua kali. | Putus respons secara terkendali setelah commit, ulangi kunci dan isi yang sama, lalu periksa identitas hasil dan jumlah perubahan. |
| Availability | Bagian waktu atau permintaan yang bisa dilayani pada periode tertentu. Proses aktif bisa kehilangan akses penyimpanan. | Catat probe layanan selama periode latihan, termasuk pemulihan gangguan, dan definisikan respons mana yang layak dihitung. |
| Observability | Tim dapat menalar keadaan internal dari keluaran seperti log, metrik dan trace. Log tanpa korelasi menyulitkan diagnosis. | Dengan satu ID korelasi dan waktu, temukan aksi, hasil penyimpanan, serta alasan penolakan tanpa data pribadi. |
| Accessibility | Alur bisa digunakan dengan kemampuan dan teknologi bantu yang berbeda. Fokus atau status bisa terlewat. | Selesaikan alur dengan keyboard. Periksa label, urutan fokus, pesan kesalahan dengan pembaca layar, serta tampilan teks besar. |
| Compatibility | Perubahan menjaga kontrak dengan versi atau klien yang masih didukung. Field yang diganti bisa merusak klien lama. | Jalankan kontrak versi lama serta baru terhadap rilis kandidat. Catat periode dukungan dan migrasi. |
| Portability | Aplikasi dapat dipindah ke lingkungan yang didukung dengan perubahan terkendali. Path absolut bisa mengunci satu mesin. | Jalankan smoke pada dua lingkungan target atau dua checkout, dengan konfigurasi eksternal. Catat versi serta cara menyiapkan. |
| Cost efficiency | Beban kerja yang berguna dicapai dengan biaya wajar. Kapasitas menganggur dan query boros tetap berbiaya. | Dengan dataset dan beban yang sama, bandingkan waktu CPU, kapasitas simpan, dan estimasi biaya per seribu konfirmasi berhasil. |
| Simplicity | Tim menanggung sesedikit mungkin komponen dan aturan yang memenuhi kebutuhan. Setiap layanan tambahan menambah operasi. | Foto inventaris komponen dan satu skenario gagal. Periksa apakah desain yang lebih kecil memenuhi kriteria penerimaan yang sama. |

## Praktikum mandiri

Gunakan aplikasi Modul 15 atau irisan Modul 28. Pilih lima atribut dari lima risiko yang benar-benar berbeda. Tulis kriteria sebelum menyentuh kode. Pastikan sedikitnya satu pemeriksaan batas, satu komponen dengan kegagalan terkendali, satu pengamatan manusia, dan satu pengukuran sumber daya. Jalankan yang didukung lingkungan. Untuk tes yang memerlukan browser, aksesibilitas atau basis data, tulis perangkat, data, perintah dan bukti yang dibutuhkan.

Misalkan observability membaik ketika lebih banyak data dicatat, sementara privasi memburuk jika log memuat email. Rancang contoh yang memakai ID permintaan dan alasan hasil untuk diagnosis. Buktikan diagnosis tetap bisa dilakukan dan periksa bahwa email hilang dari log. Catat akibat jika ID korelasi juga hilang.

**Selesai jika** pembaca bisa memilih satu baris risiko, mengulangi pengujiannya, membandingkan hasil dengan batas, serta menjelaskan mutu lain yang belum dibuktikan oleh hasil itu. Gunakan [Modul 17.03](TEORI.md) untuk memilih lapisan uji.
