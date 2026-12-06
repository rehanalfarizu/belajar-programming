# Mini Project — Periksa kapasitas pemesanan

Pengelola ruang menunggu sumber kuota sebelum memutuskan apakah pesanan bisa diterima. Buat dua file `.mjs` di `mini-pesan-saya` dalam folder sesi, satu untuk fungsi dan satu untuk tes.

1. Tulis kontrak yang menerima loader kuota, jumlah yang diminta, dan fungsi pencatat. Loader dipanggil sekali. Catat `mulai` sebelum loader selesai dan `selesai` setelah nilai diterima. Fungsi memberi boolean dari kecukupan kuota.
2. Buat loader lokal yang memberi 2. Uji permintaan 2 dan 3. Simpan jejak ketika loader mengembalikan Promise yang ditolak.
3. Siapkan tes yang mengamati `mulai` tepat setelah memanggil fungsi, kemudian menunggu Promise fungsi. Pada kegagalan, pesan loader harus sampai ke pemanggil dan `selesai` tidak tercatat.
4. Perlihatkan satu perubahan yang membuat tes gagal, misalnya mencatat `selesai` sebelum loader memenuhi hasil. Kembalikan urutannya dan jalankan lagi.

Selesai jika kuota batas, urutan pencatatan, frekuensi pemanggilan, dan penolakan bisa diuji. Jelaskan mana yang harus diuji sebelum `await` dan mana sesudahnya.

**Langkah berikutnya** · [05.07 — Bandingkan loop dengan filter dan map](../07-pilih-dan-petakan/TEORI.md).
