# Mini Project · Pemeriksaan data label

**Prasyarat** · [Format modul](../01-batas-modul/TEORI.md), [JSON](../02-json/TEORI.md), dan [penanganan error](TEORI.md).

Pemasok menyerahkan label ruang berupa berkas JSON. Petugas butuh alat lokal yang memisahkan tiga hasil: format JSON gagal, data label melanggar kontrak, atau label siap ditampilkan.

Buat folder `mini-label-saya` dalam folder sesi. Pisahkan fungsi parsing-validasi `.mjs`, program yang menampilkan hasil, dan tes. Label sah memiliki properti `room` berupa string tidak kosong dan `capacity` berupa bilangan bulat aman nonnegatif. Dokumen lain yang masih bisa diparse memerlukan pesan data tidak sah. Untuk JSON rusak, tampilkan pesan format. Program boleh membaca satu berkas tetap. Gunakan data fiktif dan tampilkan pesan yang tidak memuat dokumen mentah.

1. Definisikan keluaran untuk `{"room":"Ruang A","capacity":0}`, `{"room":"","capacity":1}`, `{"room":"Ruang A","capacity":"1"}`, `null`, dan `{`.
2. Mulai dari satu kasus normal, tambahkan pemeriksaan format, lalu tambahkan pemeriksaan data. Siapkan satu tes untuk ketiga jenis hasil dan periksa pada setiap tahap.
3. Uji satu kesalahan yang menyatukan dua kategori. Catat gejala sebelum perbaikan dan laporan sesudahnya. Tuliskan cara menjalankan program dan tes dari akar akademi di catatanmu.

Selesai jika data nol diterima, data keliru dan format rusak memberi laporan berbeda, dan kamu bisa menunjukkan di bagian mana setiap kategori diputuskan.

**Langkah berikutnya** · [05.04 — Lacak scope dan state dalam closure](../04-scope-dan-closure/TEORI.md).
