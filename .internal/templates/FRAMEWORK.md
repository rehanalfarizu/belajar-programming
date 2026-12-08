# Rancangan tutorial framework atau library

1. Sebutkan kategori, tujuan tunggal tiap tutorial, masalah pengguna, dan prasyarat. Buktikan mekanismenya dari bahasa atau API bawaan. Pertahankan kontrak saat membandingkan.
2. Ajarkan dependensi dan cara memasangnya pada lingkup lab, versi yang diverifikasi, lockfile bila relevan, konfigurasi, titik masuk, serta peran berkas. Gunakan satu perubahan per langkah dengan prediksi, perintah, dan hasil teramati.
3. Jelaskan simbol dan API baru, lifecycle, aliran data, pemilik state, dan abstraksi internal yang perlu dipahami untuk debugging. Sediakan satu contoh kecil yang dapat dijalankan dan satu bug yang dapat direproduksi.
4. Ubah satu bagian contoh, lalu berikan [praktikum mandiri](PRAKTIKUM.md) dengan kontrak berbeda. Rangkai hasil ke Mini Project dan Final Project sesuai [template](PROYEK.md).
5. Bandingkan cara dengan alat bawaan dan cara dengan framework. Periksa dampak pada biaya operasi dan pemeliharaan, keamanan, performa, pengujian dan deployment. Nyatakan batas pemakaian dan kapan alat dasar mencukupi. Tautkan dokumentasi primer sesuai versi.

Perlihatkan jejak satu masukan dari titik masuk sampai keluaran dan satu keadaan gagal. Tunjukkan siapa yang mengendalikan aliran dan bagaimana kesalahan diubah menjadi respons. Catat hasil pengujian lokal dan deployment sesuai lingkungan yang benar-benar diperiksa.

## Review sebelum status siap

Pisahkan tahap penulisan dan review. Catat bukti A–H, lokasi implementasi, kekurangan, tindakan serta hasil pada [matriks yang sudah ada](../CAKUPAN.md#audit-kepatuhan-seluruh-sesi-ah). Gunakan aturan [AGENTS](../../AGENTS.md#prioritas-pembelajaran-dan-kelulusan). Review membaca penjelasan dan mengikuti keadaan berkas pada tiap tahap, bukan menghitung heading atau keyword. Jika gate tidak relevan, jelaskan artefak yang dinilai serta alasannya. Jangan menandai VERIFIED selama masih ada gate terbuka. Bedakan simulasi/review editor dari uji pemula manusia dan kemampuan pelajar.
