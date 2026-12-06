# 19.03 — Tangani sinyal dan risiko operasi

**Prasyarat** · [19.02](../02-kontrol-aplikasi/TEORI.md) dan [Git](../../07-git-dan-github/00-panduan.md).

## Tutorial kecil — Tinjau perubahan dependency

Catat package langsung dan transitif dari package-lock.json lab. Bedakan perubahan versi, kode pihak ketiga, serta hak proses yang menggunakan dependency itu. Periksa advisori vendor dan versi yang terpengaruh. Jalankan baseline sebelum dan sesudah versi diubah di salinan yang diizinkan. Pertimbangkan integritas lockfile, sumber registry tepercaya, update, pembatasan izin proses, serta secrets yang hanya tersedia bagi komponen yang memerlukan. Uji juga apakah rollback meninggalkan versi rentan aktif.

## Tutorial kecil — Bedakan sinyal dan kesimpulan

Buat tiga log sintetis: keberhasilan, penolakan tunggal, dan beberapa penolakan pada akun fiktif. Untuk setiap sinyal, tentukan bukti tambahan, prioritas, kontrol yang dapat diuji, dan pemilik tindak lanjut. Bantuan AI dapat merangkum bukti, namun keluaran model dapat salah dan tidak berwenang untuk memperluas akses. Tetapkan review manusia untuk tindakan yang berdampak, kredensial minimum, batas penggunaan dan retensi audit. Jika teks buatan pihak luar mencoba mengubah perilaku pemindai atau asisten, perlakukan teks itu sebagai data dan verifikasi tindakan dengan kebijakan aplikasi.

**Mandiri** · Buat tabletop insiden: log sintetik menunjukkan penolakan dari versi baru. Periksa perubahan kontrak, konfigurasi izin, dan rollback pada lab. Jangan menyimpulkan penyebab dari satu log. **Selesai jika** catatan menunjukkan urutan deteksi, verifikasi, penahanan, pemulihan dan perbaikan. Ulangi bukti lokal dengan `node --test 19-cybersecurity/02-kontrol-aplikasi/uji.test.mjs`.

Gunakan [kasus phishing dan malware](../PENCEGAHAN.md#phishing-dan-pencegahannya) untuk berlatih memilih bukti, saluran pelaporan, dan tindakan pemulihan.

**Langkah berikutnya** · [Mini Project — Matriks izin dan bukti penolakan](../04-mini-project.md).

**Rujukan** · [R42](../../.internal/research/REFERENSI.md#r42), [OWASP ASVS](https://asvs.owasp.org/).
