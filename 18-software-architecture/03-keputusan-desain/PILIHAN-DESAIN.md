# Kapan kompleksitas tambahan layak dibayar

**Tujuan** · Pilih desain paling kecil yang memenuhi kebutuhan terukur. Rekam biaya menjalankan, menguji, mengamankan, dan membatalkan keputusan. Gunakan [studi reservasi](../../16-software-engineering/01-kebutuhan/SDLC.md) dan [atribut kualitas](../../17-testing-dan-quality/03-kualitas-lintas-layer/ATRIBUT-KUALITAS.md).

## Penelusuran — Empat rilis yang mungkin

1. Kutipan biaya berupa fungsi kalkulasi. Tes nol, kapasitas tepat, dan kapasitas terlampaui. Belum ada penulisan.
2. Dua operator perlu konfirmasi serentak dan catatan bertahan saat proses mati. Tambahkan basis data dengan transaksi. Buktikan satu ID dan sisa 0 dalam skenario kursi terakhir.
3. Notifikasi sesekali tertahan tetapi pemesanan harus tetap tersimpan. Coba simpan catatan kerja bersama transaksi dan proses setelah commit. Ukur antrean serta waktu pemulihan. Pilih broker hanya jika kebutuhan operasional melampaui worker yang ada.
4. Ukur dashboard yang mulai lambat. Gunakan profil dan rencana query. Cache pantas jika bottleneck masih ada setelah query diperbaiki, tingkat hit bisa diukur, dan konsumen dapat menerima data lama. Kapasitas saat konfirmasi tetap diperiksa melalui transaksi.

## Bukti yang perlu ada sebelum menambah bentuk

| Pilihan | Bukti kebutuhan dan pembanding kecil | Biaya, risiko serta uji |
| --- | --- | --- |
| Function | Aturan berulang atau bisa diuji tanpa efek. Coba nama lokal yang jelas untuk satu ekspresi. | Input, hasil, nama, batas definisi. Uji kasus yang memisahkan aturan dan format. |
| Module | Pemanggil atau alasan perubahan berbeda. Coba fungsi dalam satu file dahulu. | API publik, import, versi. Uji entry point asli dan pemanggil lain. |
| Class | Beberapa operasi berulang menjaga satu keadaan dan invarian. Coba objek data plus fungsi. | Waktu hidup objek dan keadaan tersembunyi. Uji dua instansi serta transisi salah. |
| Interface | Dua pemanggil atau adapter perlu kontrak bersama dan perubahan terpisah. Coba parameter fungsi. | Kontrak harus dipelihara. Uji substitusi termasuk error serta batas. |
| Abstraction | Variasi yang nyata berbagi model stabil. Coba dua fungsi yang jelas. | Sesuaikan kosakata dengan domain. Uji variasi selain yang melahirkan abstraksi. |
| Framework | Bentuk rute, middleware, lifecycle, dan penanganan error mulai berulang. Coba fitur runtime bawaan. | Pembaruan, integrasi, risiko dependensi. Uji kontrak HTTP dan kegagalan pada lifecycle nyata. |
| Database | Data bertahan lintas proses, operasi serentak, akses terkontrol, atau transaksi diperlukan. Coba file untuk satu operator dengan data terbatas. | Migrasi, backup, restore, otorisasi. Uji gagal separuh dan transaksi serentak. |
| ORM | Pemetaan serta migrasi berulang pada model yang perlu dijaga. Coba query berparameter dan mapper kecil. | Query tersembunyi dan kompatibilitas. Ukur query, transaksi, dan perilaku data lama. |
| Cache | Pembacaan berulang mahal setelah diagnosis, dan toleransi data lama jelas. Coba query dan indeks yang tepat. | Invalidation, memori dan akses. Uji hit, miss, kedaluwarsa, dan sumber yang berubah. |
| Message queue | Kerja berat perlu dipisahkan waktunya atau konsumen perlu pulih mandiri. Coba kerja lokal dan outbox kecil. | Duplikasi, urutan dan operasi broker. Uji pesan lama, retry, replay dan antrean tertahan. |
| Load balancer | Lebih dari satu instance dibutuhkan menurut kapasitas atau ketersediaan. Coba perbaikan bottleneck satu instance. | Health, koneksi, sesi, biaya lalu lintas. Uji instance mati, health gagal dan distribusi beban. |
| Microservices | Batas domain, pemilik dan skala atau deployment independen memiliki bukti. Coba modular monolith. | Jaringan, versi kontrak, observability dan data lintas layanan. Uji timeout, kegagalan parsial, dan pemulihan. |
| Kubernetes | Banyak workload memerlukan orkestrasi dan tim mampu mengoperasikannya. Coba server terkelola, satu deployment atau Compose lokal sesuai kebutuhan. | Klaster, akses, biaya dan pemulihan. Uji rollout, health, rescheduling, dan rollback di lingkungan latihan. |
| Infrastruktur tambahan | Hambatan deployment, RTO, skala atau segregasi tanggung jawab terukur. Coba opsi terkelola yang lebih kecil. | Pemilik, anggaran, biaya saat diam, pencabutan akses. Uji prosedur gangguan dan cara menghapus komponen. |

## Praktikum dan evaluasi

Buat [catatan keputusan](../../.internal/templates/KEPUTUSAN-DESAIN.md) untuk salah satu skenario. Untuk setiap pilihan, tulis permintaan nyata, kebutuhan saat ini, alternatif sederhana, bukti, biaya, risiko, keamanan, maintainability, performa, kemudahan pengujian, dan dampak operasi. Tentukan ambang tinjauan ulang yang dapat diukur. Berikan konsekuensi bila pilihan keliru dan cara kembali.

**Terbimbing** · Jalankan tes kontrak [alokasi](../01-batas-dan-adapter/uji.test.mjs). Jelaskan bagian yang dapat diperiksa dengan memori dan rancang tes untuk bagian penyimpanan yang perlu transaksi. Tunda pemilihan cache sampai ada pengukuran dan kebutuhan membaca. Pertahankan otorisasi, validasi, serta uji regresi sebagai bagian desain.

**Mandiri** · Aplikasi kios kehilangan respons setelah mencatat pengembalian barang. Tentukan apakah yang dibutuhkan adalah idempotensi, antrean, pemisahan layanan, atau perubahan pesan UI. Gunakan fake untuk mereproduksi hasil dan ukur satu konsekuensi nyata. Selesai jika tim dapat menelusuri keputusan ke bukti, menjelaskan risiko yang tersisa, dan mengulang uji tanpa infrastruktur produksi.
