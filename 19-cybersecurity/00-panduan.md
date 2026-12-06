# Modul 19 — Keamanan defensif

Masuk setelah [Final Project arsitektur](../18-software-architecture/05-final-project.md). Gunakan data fiktif dan aplikasi yang kamu kelola di lingkungan latihan. Tujuan utama adalah menyatakan aset dan invariant, memasang kontrol, menguji denial, dan menangani insiden dengan bukti yang aman.

Untuk melihat praktik yang langsung bisa dijalankan, buka [contoh pengerjaan 19.02](02-kontrol-aplikasi/TEORI.md#contoh-pengerjaan-di-vs-code). Di sana kamu menjalankan [kode aturan akses](02-kontrol-aplikasi/kontrol.mjs) dan [tes acuan](02-kontrol-aplikasi/uji.test.mjs), lalu menulis satu tes sendiri pada salinan. Sesi 19.01 memakai model ancaman dan matriks izin. Sesi 19.03 memakai simulasi keputusan berdasarkan log fiktif.

1. [Threat modeling dan kontrol](01-model-ancaman/TEORI.md).
2. [Hak akses, input dan pencatatan](02-kontrol-aplikasi/TEORI.md).
3. [Operasi keamanan dan ancaman berbantuan AI](03-operasi-defensif/TEORI.md).
4. [Pencegahan brute force, phishing, dan malware](PENCEGAHAN.md). Jalankan simulasi keputusan pembatasan login dan kerjakan kasus dari pesan serta peringatan perangkat fiktif.
5. [Mini Project](04-mini-project.md) dan [Final Project](05-final-project.md).

Ketik kode pada salinan. Baseline dan fixture hanyalah pembanding. Simpan bukti uji tanpa memasukkan token, frasa masuk, atau data pengguna. Jika hasil model atau alat otomatis memberi rekomendasi, cek ulang kode, sumber primer dan kontrak sebelum mengubah kontrol.

**Langkah berikutnya** · [19.01 — Peta aset dan batas kepercayaan](01-model-ancaman/TEORI.md).
