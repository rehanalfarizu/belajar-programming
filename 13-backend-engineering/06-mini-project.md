# Mini Project — API permintaan bantuan

Buat layanan loopback untuk mencatat antrean bantuan laboratorium. Gunakan POST untuk masukan bertipe JSON, GET untuk daftar dan satu status, PUT untuk perubahan label, dan DELETE untuk membatalkan. Mulai dari satu rute valid. Tambahkan pengecekan panjang input sebelum menerima data.

Tambahkan autentikasi dengan sesi fixture dan periksa bahwa hanya pemilik dapat membatalkan permintaannya. Buat worker sederhana untuk memperbarui satu status. Saat antrean penuh, layanan melaporkan kegagalan dengan pesan ringkas. Uji pemilik, akun lain, sesi absen, batas antrean, dan JSON invalid. Tulis jejak HTTP dan satu kasus yang berbeda hasilnya sebelum dan sesudah perbaikan.

**Langkah berikutnya** · [Final Project — Layanan inventaris komunitas](07-final-project.md).
