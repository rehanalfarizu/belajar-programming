# 13.03 — Pisahkan autentikasi dari izin

**Prasyarat** · [13.02](../02-rest-dan-validasi/TEORI.md) dan validasi masukan. Gunakan lingkungan loopback dan akun fiktif.

## Model mental — Identitas dan keputusan akses

Autentikasi membuktikan siapa yang sedang bertindak. Otorisasi menilai tindakan yang diizinkan terhadap resource tertentu. Pada sesi server, browser menyimpan pengenal opak dan server memetakan pengenal itu ke identitas serta masa berlaku. Buat tabel akun pemilik, akun kedua, dan pengguna tanpa sesi. Uji baca, perubahan, dan penghapusan setelah menentukan keputusan yang semestinya.

Pada lab lokal, tandai titik sesi dibuat, dibaca, diperbarui dan dicabut. Gunakan ID permintaan di catatan diagnosis. Singkirkan password, token, dan isi sesi dari log. Buktikan bahwa sesi kedaluwarsa ditolak, logout mencabut akses sesuai kontrak, dan akun kedua tetap tidak bisa bertindak atas data pemilik.

## Tutorial kecil — Identitas dan sesi

Dalam lab, autentikasi membuktikan bahwa pemanggil mengenal frasa masuk. Otorisasi memutuskan apakah pemanggil punya izin pada endpoint. Mulai dari masukan nama serta frasa fiktif. `makeUser` menghasilkan salt acak, menjalankan KDF `scrypt`, dan menyimpan digest. Saat login sistem menghitung ulang digest dengan salt akun dan membandingkan dua buffer panjang sama. Pesan kredensial generik dipakai untuk akun yang tidak ditemukan dan frasa yang salah. Data rahasia tidak dikirim dalam respons.

Pahami `createSessionApp` dalam [contoh](sesi.mjs). Setelah login sah, server membuat id acak dan menyimpan masa berlaku serta akun pada Map. Cookie membawa id sesi. `HttpOnly` mengurangi paparan cookie ke JavaScript browser, `SameSite` mengendalikan kapan browser menyertakannya lintas situs, dan `Secure` diperlukan saat layanan HTTPS dipasang. Test opsi `secureCookies: true` pada kontrak header. Loopback HTTP dalam tutorial memakai opsi lokal. Pada layanan sebenarnya, ukur batas sesi dan pakai penyimpanan server yang mendukung sesi yang dibatalkan lintas worker.

## Tutorial kecil — Uji batas otorisasi

Tulis prediksi pada setiap jalur berikut sebelum menjalankan tes.

| Permintaan | Bukti | Harapan |
| --- | --- | --- |
| `GET /profil` | Tanpa sesi | 401 |
| `GET /admin/agenda` | Sesi pembaca | 403 |
| `GET /admin/agenda` | Sesi admin | 200 |
| `GET /profil` | Kedaluwarsa atau sesudah logout | 401 |
| `POST /login` | Percobaan melebihi batas contoh | 429 dan `Retry-After` |

Tempatkan middleware sesi sebelum pemeriksaan peran. Untuk diagnosis, periksa urutan middleware dan nilai peran pada salinan dengan data fiktif. Pada lingkungan dengan proxy tepercaya, tetapkan kebijakan koneksi dan pembatasan laju berdasarkan identitas yang diverifikasi. Catat jika kebijakan in-memory tidak berfungsi lintas proses.

JWT dapat membawa klaim yang ditandatangani. Tanda tangan memeriksa integritas dan asal kunci, dan isi token umumnya tetap terbaca. Untuk memvalidasi JWT, pilih algoritme yang dinyatakan oleh aplikasi, kunci, issuer, audience dan masa berlaku. Pilih mekanisme revokasi sesuai kebutuhan. Lab memakai id sesi opak agar logout dan kedaluwarsa bisa dibuktikan lewat pemeriksaan server. Pada operasi browser yang mengubah data, pertimbangkan kontrol CSRF tambahan sesuai topologi origin, cookie, dan risiko.

**Mandiri** · Tambah rute baca daftar milik pengguna dan rute perubahan yang hanya boleh dilakukan pemilik. Tulis contoh dua akun berbeda, sesi absen, sesi kedaluwarsa, dan peran admin. Gunakan fixture dari tes, lalu jalankan `node --test 13-backend-engineering/03-sesi-dan-izin/uji.test.mjs`. Selesai jika kamu dapat menunjukkan sesi, identifier, alasan 401 atau 403, dan bukti batas percobaan.

**Langkah berikutnya** · [13.04 — Buktikan cache, antrean, upload dan webhook](../04-operasi-dan-kontrak/TEORI.md).

**Rujukan** · [R30](../../.internal/research/REFERENSI.md#r30), [R42](../../.internal/research/REFERENSI.md#r42).
