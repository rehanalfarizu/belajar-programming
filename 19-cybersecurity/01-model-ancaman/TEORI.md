# 19.01 — Peta aset dan batas kepercayaan

**Prasyarat** · [Modul arsitektur](../../18-software-architecture/05-final-project.md).

## Tutorial kecil — Ulas satu alur

Gambar browser → API → database dan pengiriman log ke operator. Beri aset untuk setiap alur, misalnya identitas, sesi, data pemesanan, dan bukti audit. Tandai batas jaringan, hak operator serta data luar. Tulis invariant “pengguna A hanya membaca data A kecuali peran yang ditetapkan kebijakan dan scope menyatakan lain”. Dalam STRIDE, periksa asumsi seputar identitas, perubahan data, audit, keterbukaan, ketersediaan dan kenaikan hak. Catat kemungkinan, dampak, kontrol, pemilik dan bukti.

Buat tabel kontrol dengan latihan sendiri. Untuk pemesanan, cek otorisasi pada operasi baca dan tulis. Untuk identitas, gunakan sesi yang berlaku terbatas dan hashing yang sesuai. Untuk data, pilih parameter SQL dan validasi tipe. Untuk status, gunakan log yang membatasi field. Lapisi kontrol pada beberapa batas, misalnya sesi di API, filter pemilik pada query dan izin minimum di database. Penolakan pada salah satu batas wajib punya bukti.

**Mandiri** · Tambahkan ekspor laporan ke model. Tentukan autentikasi, izin resource, retensi, dan pengujian. **Selesai jika** kamu bisa menunjuk bukti konkret pada tes akses pemilik aplikasi sendiri. Contoh tes tersedia melalui `node --test 19-cybersecurity/02-kontrol-aplikasi/uji.test.mjs`.

**Langkah berikutnya** · [19.02 — Uji kontrol akses dan perilaku gagal](../02-kontrol-aplikasi/TEORI.md).

**Rujukan** · [R42](../../.internal/research/REFERENSI.md#r42), [OWASP ASVS](https://asvs.owasp.org/).
