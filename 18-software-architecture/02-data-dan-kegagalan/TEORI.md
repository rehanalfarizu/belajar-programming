# 18.02 — Tangani publikasi dan data terlambat

**Prasyarat** · [18.01](../01-batas-dan-adapter/TEORI.md), antrean dan transaksi Modul 13–14.

## Tutorial kecil — Ikuti data melalui pembaca kedua

Catatan utama menyimpan jumlah kursi. Dashboard mengonsumsi snapshot versi dari pesan dan dapat tertinggal. Tulis versi 1 dengan 0 pesanan, lalu versi 2 dengan 1. Jalankan versi 2 dahulu dan versi 1 setelahnya. Pembaca menyimpan versi terbaru per ruang. [Contoh](proyeksi.mjs) mengembalikan `true`, `false`, dan `1`. Buktikan bahwa duplikat versi 2 tidak mengubah hasil.

Jika pesan berisi delta, urutan dan hilangnya satu versi menentukan hasil. Contoh sengaja memakai snapshot yang sudah dihitung, sehingga menolak snapshot lebih lama cukup. Kaitkan idempotensi dengan kontrak, versioning dan deduplikasi. Outbox dapat menulis perubahan domain dan pesan yang akan dikirim dalam satu transaksi. Worker dapat mengulang publikasi dan konsumen harus mengatasi duplikat. Tes juga kegagalan kerja sebelum publikasi, temporal mismatch, dan penanganan antrean tertahan.

Dalam pemisahan layanan, jaringan memunculkan timeout, kegagalan parsial, antrean dan perubahan urutan. Kualitas seperti konsistensi penghitungan kursi dan ketersediaan pembacaan dashboard mungkin mempunyai kontrak berbeda. Saat jaringan terpartisi, keputusan perlu menjelaskan data mana yang boleh tertinggal dan operasi mana yang harus menolak permintaan agar invariant bertahan.

**Mandiri** · Buat proyeksi kedua untuk dua ruang dan tunjukkan hasil untuk snapshot kosong, duplikat, serta urutan terbalik. **Selesai jika** test `node --test 18-software-architecture/02-data-dan-kegagalan/uji.test.mjs` lulus dan kamu dapat menjelaskan strategi rekonsiliasi saat dashboard tertinggal.

**Langkah berikutnya** · [18.03 — Evaluasi pilihan arsitektur](../03-keputusan-desain/TEORI.md).

**Rujukan** · [R19](../../.internal/research/REFERENSI.md#r19), [gaya arsitektur Microsoft](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/).
