# 15.02 — Uji kontrak dan izin dari ujung ke ujung

**Prasyarat** · [15.01](../01-irisan-vertikal/TEORI.md).

## Model mental — Pilih tes yang dapat membedakan sebab

Tes unit dapat menolak judul kosong tanpa server. Tes HTTP menunjukkan status dan header melalui router. Tes integrasi dengan PostgreSQL menunjukkan batas referensi dan transaksi. Tes browser memberi bukti alur, status visual dan fokus. Untuk satu bug, gunakan lapisan tertipis yang dapat memicu gejalanya dan satu pemeriksaan ujung untuk alur paling penting. Jika penyimpanan gagal di fixture, status gagal tidak boleh menyatakan operasi berhasil. Jika permintaan kedua ditolak, cek data awal tertahan.

Untuk deployment, rencanakan urutan build, migrasi, start, probe readiness dan smoke. Catat runtime, metode pengelolaan kredensial, status koneksi dan lokasi log. Pisahkan gejala client build yang tidak tersedia dari API yang tidak bisa mengakses DB. Gunakan status HTTP, hasil probe, dan pencatatan waktu dari fixture untuk menentukan lapisan yang gagal.

## Tutorial kecil — Lacak satu kesalahan ke layer yang tepat

Buat tabel bukti dengan empat kolom: kondisi input, request/response, operasi SQL yang diharapkan, dan perubahan UI. Uji 400 dari field kosong dan 409 dari dua request yang bersaing. Periksa pesan singkat pada UI dan data yang benar-benar disimpan. Kegagalan saat HTTP diterima tidak selalu berarti kegagalan transaksi, sehingga ulangi dengan cek keadaan sumber sebelum retry.

## Tutorial kecil — Uji pemilik berbeda

Buat dua akun fixture. Masuk dengan B setelah A menyimpan data. Uji bahwa daftar B kosong dan DELETE dengan id milik A tidak membatalkan record A. Pemilik ditentukan server melalui sesi. Query `DELETE ... WHERE id=$1 AND owner=$2` mengikat pemeriksaan dan tindakan pada statement yang sama. Argumen id JSON dari browser tidak menetapkan hak akses. Catat response status serta cek SQL akhir.

## Tutorial kecil — Siapkan aturan pemasangan

Beda proses build client dan start API. Pada lab, Express menyajikan hasil build sehingga browser serta API satu origin. Dalam deployment, tentukan user DB dengan izin sempit, TLS, cookie secure, penyimpanan sesi lintas worker, health check, dan cara menjalankan migrasi sebelum aplikasi baru. Pertahankan rollback aplikasi dan perubahan skema yang kompatibel untuk proses lama yang masih aktif.

**Mandiri** · Tambahkan perkiraan jumlah antrean pada halaman tanpa mengirim data pemilik lain. Buat satu tes saat database tidak tersedia dan satu tes dua akun. Selesai jika kamu dapat menjelaskan hasil yang terlihat pengguna dan sumber kegagalan dari log yang tidak mengandung payload pribadi. Gunakan `npm test --prefix 15-fullstack-engineering/01-irisan-vertikal`.

**Langkah berikutnya** · [Mini Project — Irisan pendaftaran kelas](../03-mini-project.md).

**Rujukan** · [R30](../../.internal/research/REFERENSI.md#r30), [R55](../../.internal/research/REFERENSI.md#r55), [R42](../../.internal/research/REFERENSI.md#r42).
