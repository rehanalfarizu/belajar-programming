# 17.03 — Cek kualitas yang tidak cukup dari unit test

**Prasyarat** · [17.02](../02-integrasi-dan-kontrak/TEORI.md) serta [lab React](../../12-frontend-engineering/03-kualitas-frontend/TEORI.md).

1. **Komponen.** Buka tes React `katalog.test.tsx`. Uji nama yang dibaca pengguna dan fokus. Tambah satu tindakan keyboard dan uji status hasil. Tes komponen dapat membantu membaca perilaku tetapi lingkungan DOM simulasi tidak mengukur layout sungguhan.
2. **End to end.** Baca `katalog.spec.ts`. Pilih agenda, berpindah rute, dan periksa ringkasan. Lalu ulangi menggunakan fixture respons gagal. Pisahkan kritikal path dari kombinasi edge case yang dapat diuji lebih cepat di unit atau integrasi. Gunakan locator berbasis role dan tunggu kondisi yang teramati.
3. **Aksesibilitas.** Susun tiga pemeriksaan yang dapat diulang: navigasi dengan Tab, asosiasi label, dan kontras. Uji heading serta keadaan dinamis pada halaman lokal. Pastikan perubahan status bisa dipersepsikan.
4. **Keamanan defensif.** Uji akun A dan B pada fitur sendiri. Satu tindakan atas data A harus ditolak untuk B. Bandingkan status 401 dan 403 sesuai kontrak dan pastikan detail internal tidak muncul. Uji batas ukuran input di fixture. Simpan hanya bukti yang diperlukan.
5. **Performa.** Definisikan beban terbatas pada layanan loopback. Mulai dari satu request, ukur distribusi waktu dan error. Uji beberapa ukuran masukan dengan jumlah eksekusi tetap. Pisahkan fungsi murni dari pengujian server nyata. Profil menjelaskan sebab; benchmark memberi ukuran. Ulangi ketika membandingkan perubahan.

Jalankan `npm test --prefix 12-frontend-engineering/01-reaktivitas` untuk komponen. Untuk browser gunakan Playwright sesuai Modul 12. Jika browser belum bisa dijalankan, catat batas itu sebagai hasil lingkungan, dan lakukan pemeriksaan yang tersedia. **Mandiri** · Buat matriks lima jenis tes untuk aplikasi Modul 15. Pilih satu kontrak yang cocok untuk tiap jenis tes. Selesai jika kamu dapat menjelaskan cakupan, bukti, biaya pemeliharaan, dan failure modes yang tersisa.

Gunakan [atribut kualitas yang bisa dibuktikan](ATRIBUT-KUALITAS.md) untuk menurunkan kasus dari risiko, batas mutu, dan lingkungan sebelum menyusun matriks mandiri.

**Langkah berikutnya** · [Mini Project — Bukti dari tiga tingkatan](../04-mini-project.md).

**Rujukan** · [R24](../../.internal/research/REFERENSI.md#r24), [R27](../../.internal/research/REFERENSI.md#r27), [Playwright](https://playwright.dev/docs/writing-tests).
