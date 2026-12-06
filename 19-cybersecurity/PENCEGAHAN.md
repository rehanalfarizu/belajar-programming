# Pencegahan brute force, phishing, dan malware

**Tujuan** · Kenali jenis risiko, pilih perlindungan yang mengurangi peluang atau dampaknya, lalu tunjukkan bukti perlindungan bekerja.

Pertahanan berlapis melindungi data di titik yang berbeda. Pembatasan login melindungi proses verifikasi. Otorisasi membatasi tindakan setelah login. Perlindungan perangkat memantau file dan program yang dijalankan. Cadangan membantu memulihkan data. Setiap kontrol punya keadaan saat ia bisa gagal, sehingga aplikasi juga perlu punya cara mendeteksi dan menangani insiden.

## Brute force dan penyalahgunaan kredensial

| Istilah | Risiko yang ditangani |
| --- | --- |
| Brute force pada login | Banyak tebakan kata sandi diarahkan ke satu akun. |
| Password spraying | Kata sandi yang lazim dicoba pada banyak akun. |
| Credential stuffing | Pasangan akun dan kata sandi yang bocor digunakan kembali di layanan lain. |

Pembatasan percobaan atau *rate limiting* mengurangi jumlah percobaan yang dapat diteruskan dalam suatu jangka waktu. Aplikasi dapat melihat kegagalan per akun dan per sumber agar mampu menangani pola yang berbeda. Sumber berarti kelompok permintaan yang ditentukan server dari informasi tepercaya. Jaringan kantor atau kampus bisa dipakai banyak pengguna, jadi pembatasan per sumber juga dapat memengaruhi pengguna yang sah. Penundaan bertahap dan prosedur pemulihan yang teruji membantu mengurangi dampak tersebut. [Pencegahan penyalahgunaan kredensial OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html), [rate limiting NIST](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/).

Kontrol lain menangani risiko di tempat berbeda.

- Kata sandi panjang dan unik per layanan mengurangi dampak kebocoran dari layanan lain. Pengelola kata sandi membantu menyimpan kata sandi yang berbeda.
- MFA meminta faktor tambahan. Passkey WebAuthn mengikat autentikasi pada situs yang sesuai sehingga memberi perlindungan terhadap phishing kredensial.
- Server menyimpan kata sandi sebagai hash bersalt dengan algoritma khusus kata sandi. Hashing melindungi kata sandi tersimpan, sedangkan pembatasan login bekerja ketika permintaan masuk.
- Respons login yang seragam membantu mengurangi petunjuk tentang ada atau tidaknya akun. Catat kegagalan login secukupnya untuk investigasi. Simpan kata sandi, OTP, token, dan isi sesi di luar log. [Autentikasi OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html), [kekuatan kata sandi NIST](https://pages.nist.gov/800-63-4/sp800-63b/passwords/), [ketahanan phishing NIST](https://pages.nist.gov/800-63-4/sp800-63b.html#phishing-resistance).

### Praktikum pembatasan login

Pada [simulasi JavaScript](02-kontrol-aplikasi/batas-login.mjs), fungsi menerima dua **hitungan fiktif** yang dianggap sudah dihitung untuk satu jendela waktu. Untuk kegiatan ini, ambang akun adalah 3 dan ambang sumber adalah 6. Angka itu dipilih untuk memudahkan perhitungan latihan. Saat salah satu ambang tercapai, hasilnya `batasi sementara`.

| Kegagalan akun | Kegagalan sumber | Pertanyaan sebelum menjalankan |
| --- | --- | --- |
| 2 | 5 | Apakah ada ambang yang tercapai? |
| 3 | 5 | Perbandingan mana yang mengubah keputusan? |
| 0 | 6 | Mengapa akun ini ikut dibatasi? |

Dari akar akademi, jalankan kedua perintah ini.

~~~sh
node 19-cybersecurity/02-kontrol-aplikasi/batas-login.mjs
node --test 19-cybersecurity/02-kontrol-aplikasi/batas-login.test.mjs
~~~

Keluaran pertama adalah `lanjut ke verifikasi`, diikuti `batasi sementara` dua kali. Keputusan pertama meneruskan permintaan ke pemeriksaan kredensial. Tes memeriksa batas akun, batas sumber, dan hitungan yang tidak valid.

Pada salinan file, tulis tes untuk akun yang mencapai ambangnya saat sumber memiliki nol kegagalan. Sebelum menjalankan, jelaskan peran `>=` dan `||`. Pada aplikasi nyata, server perlu menghitung kegagalan dan menjaga agar pemeriksaan serta pembaruan konsisten walaupun beberapa permintaan datang bersamaan. Simulasi ini membuktikan **aturan keputusan** dari dua hitungan yang sudah tersedia.

## Phishing dan pencegahannya

Phishing memakai penyamaran untuk memancing orang memberikan informasi atau melakukan tindakan. Kejadian ini bisa datang dari email, pesan, telepon, atau QR. Identitas yang terlihat familier dan permintaan mendesak adalah alasan untuk memeriksa konteks.

**Praktik penilaian pesan fiktif** · Catat keputusan, bukti yang dibutuhkan, dan cara memverifikasi.

| Pengamatan | Langkah yang bisa kamu jelaskan |
| --- | --- |
| Nama pengirim dikenal, tetapi alamat aslinya belum pernah kamu pakai. | Buka aplikasi resmi atau hubungi pengirim melalui kontak yang sudah kamu ketahui. |
| Pesan meminta OTP atau persetujuan login yang tidak kamu mulai. | Tolak permintaan dan laporkan melalui saluran resmi. |
| Ada pemberitahuan reset kata sandi yang memang baru kamu minta. | Cocokkan waktu dan tujuan melalui aplikasi atau situs yang kamu buka sendiri. |

Untuk layanan organisasi, tentukan saluran pelaporan, aktifkan autentikasi tahan phishing jika tersedia, dan tangani pemulihan akun dengan verifikasi yang sesuai. Bila kredensial sudah dimasukkan ke situs mencurigakan, gunakan perangkat tepercaya untuk membuka layanan melalui jalur resmi, ubah kredensial yang terpapar, periksa atau akhiri sesi yang tidak dikenal melalui fitur layanan, dan laporkan kejadian. [Panduan mengenali dan melaporkan phishing dari FTC](https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams), [ketahanan phishing NIST](https://pages.nist.gov/800-63-4/sp800-63b.html#phishing-resistance).

## Malware dan pemulihan data

Malware adalah perangkat lunak berbahaya. Sebagian jenisnya mencuri informasi atau memantau perangkat. Ransomware bisa membuat file tidak dapat dipakai dan, dalam sebagian kasus, data juga diambil. Perlindungan bekerja pada beberapa tahap.

| Tahap | Perlindungan yang dapat diperiksa |
| --- | --- |
| Sebelum program masuk | Perbarui sistem dan aplikasi, ambil installer atau dependensi dari sumber resmi, lalu periksa peringatan keamanan. |
| Saat program berjalan | Gunakan akun dengan hak seperlunya, aktifkan perlindungan perangkat, dan pantau peringatan akses atau perubahan file yang tidak biasa. |
| Saat insiden dicurigai | Koordinasikan isolasi perangkat dengan pengelola sistem, catat waktu dan bukti yang tersedia, lalu cari tahu file, akun, dan perangkat yang terdampak. |
| Saat pemulihan | Pakai cadangan yang terpisah dan tepercaya. Uji pemulihan di tempat terisolasi, periksa isinya, dan kembalikan layanan setelah penyebabnya ditangani. |

**Praktik membaca sinyal** · Bayangkan perlindungan perangkat menandai satu file, dan beberapa file di folder bersama berubah dalam waktu singkat. Tulis dua pengamatan yang sudah tersedia dan dua hal yang perlu dikonfirmasi. Tentukan siapa yang mengisolasi perangkat, tanda bahwa penyebaran sudah berhenti, dan cara memilih cadangan yang layak dibuka.

**Praktik memeriksa pemulihan** · Buat file yang hanya berisi data fiktif dalam folder sementara. Pulihkan cadangannya ke file baru dan bandingkan isinya.

~~~sh
folder_uji=$(mktemp -d) &&
printf 'Laporan latihan: 12 unit\n' > "$folder_uji/asli.txt" &&
cp "$folder_uji/asli.txt" "$folder_uji/cadangan.txt" &&
cp "$folder_uji/cadangan.txt" "$folder_uji/pulih.txt" &&
cmp "$folder_uji/asli.txt" "$folder_uji/pulih.txt"
~~~

Jika isinya sama, `cmp` selesai tanpa pesan. Sekarang ubah satu baris di `cadangan.txt` dalam folder sementara itu dan salin kembali ke `pulih.txt`. Jalankan `cmp` lagi. Catat bagaimana hasilnya berubah dan jelaskan mengapa keberadaan cadangan saja belum membuktikan bahwa pemulihan akan berhasil. [Panduan malware FTC](https://consumer.ftc.gov/articles/malware-how-protect-against-detect-and-remove-it), [panduan pencegahan dan respons ransomware CISA](https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf).

## Hubungkan perlindungan dengan data aplikasi

Tentukan data mana yang paling penting, siapa yang boleh mengaksesnya, dan bukti apa yang akan kamu cari ketika perlindungan gagal. Uji izin pemilik pada [praktikum kontrol akses](02-kontrol-aplikasi/TEORI.md#contoh-pengerjaan-di-vs-code). Uji cara membaca sinyal di [operasi defensif](03-operasi-defensif/TEORI.md). Untuk setiap risiko, catat satu langkah pencegahan, satu cara mendeteksi, dan satu tindakan setelah insiden.
