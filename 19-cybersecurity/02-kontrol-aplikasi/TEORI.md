# 19.02 — Uji kontrol akses dan perilaku gagal

**Prasyarat** · [19.01](../01-model-ancaman/TEORI.md) dan [sesi Modul 13](../../13-backend-engineering/03-sesi-dan-izin/TEORI.md).

## Contoh pengerjaan di VS Code

**Kasus** · Ada laporan milik anggota A. Sebelum membaca kode, putuskan siapa yang boleh melihat laporan itu. `scope` adalah izin untuk melakukan suatu jenis tindakan. Aturan kepemilikan menentukan laporan mana yang boleh diakses dengan izin itu.

| Permintaan fiktif | Hasil dan alasannya |
| --- | --- |
| Pengunjung tanpa sesi membaca laporan A | `401` karena identitas pengguna belum diketahui. |
| Anggota A dengan izin baca membuka laporannya sendiri | `200` karena tindakan dan kepemilikannya cocok. |
| Anggota B dengan izin baca membuka laporan A | `403` karena B tidak memiliki laporan itu. |
| Reviewer dengan izin baca dan penugasan untuk A membuka laporan A | `200` karena kebijakan memberi izin baca pada penugasan itu. |
| Anggota A meminta laporan yang tidak ditemukan | `404` karena data yang dicari tidak ada. |

Di VS Code pilih **Terminal > New Terminal** dan jalankan `pwd`. Dari akar folder `belajar-programming`, jalankan dua perintah berikut. Praktikum menggunakan Node.js 24.2 atau lebih baru beserta modul bawaannya.

~~~sh
node 19-cybersecurity/02-kontrol-aplikasi/kontrol.mjs
node --test 19-cybersecurity/02-kontrol-aplikasi/uji.test.mjs
~~~

Perintah pertama mencetak `401` lalu `403`. Temukan kedua pemanggilan di bagian bawah [kontrol.mjs](kontrol.mjs). Nilai `actor` dan `row` adalah data fiktif. Fungsi mengembalikan angka keputusan secara langsung, sehingga kamu bisa mempelajari aturannya di terminal tanpa menjalankan server. Perintah kedua melaporkan dua tes lulus. [Tes acuan](uji.test.mjs) memeriksa beberapa keputusan izin dan memastikan log hanya menyimpan field yang diizinkan.

### Tulis satu tes tambahan

Tetap di terminal yang sama. Buat folder pribadi dan salin implementasi acuan. Jika folder tujuan sudah ada, pilih nama baru dan gunakan nama itu di setiap baris yang menyebut folder tujuan.

~~~sh
mkdir -p "$HOME/latihan-akademi/19" &&
mkdir "$HOME/latihan-akademi/19/kontrol-akses" &&
cp 19-cybersecurity/02-kontrol-aplikasi/kontrol.mjs "$HOME/latihan-akademi/19/kontrol-akses/" &&
cd "$HOME/latihan-akademi/19/kontrol-akses"
~~~

Tekan **⌘N** di VS Code. Ketik kode ini, lalu simpan dengan **⌘S** sebagai `uji-saya.test.mjs` di folder pribadi yang ditunjukkan `pwd`. Tes ini memeriksa kasus laporan yang tidak ditemukan.

~~~js
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkAccess } from './kontrol.mjs';

test('laporan yang tidak ditemukan menghasilkan 404', () => {
  const anggota = { id: 'A', role: 'member', scopes: ['read:reports'] };
  const status = checkAccess(anggota, null, 'read');
  assert.equal(status, 404);
});
~~~

`null` pada argumen kedua mewakili hasil pencarian kosong. `assert.equal` membandingkan keputusan aktual dengan angka yang diwajibkan kontrak. Prediksi baris mana yang mengembalikan hasil sebelum menjalankan `node --test uji-saya.test.mjs`. Setelah tes lulus, ubah sementara angka yang diharapkan menjadi `403`. Baca perbedaan hasil aktual dan harapan, pulihkan ke `404`, lalu jalankan lagi.

**Giliranmu** · Dari tabel, pilih kasus anggota A membaca laporannya sendiri. Tulis tes kedua dengan objek laporan yang sesuai. Tambahkan tes ketiga untuk anggota A tanpa izin baca. Jelaskan mengapa hasil tes ketiga berubah walaupun laporan tetap miliknya.

## Tutorial kecil — Tulis tes berdasarkan tabel izin

Mulai dari dua pemilik laporan fiktif, A dan B, serta reviewer. Tetapkan operasi, scope, pemilik, dan hasil sebelum menulis kode. Pengunjung tanpa sesi tertolak. Anggota membaca laporan miliknya jika punya scope baca. Reviewer dengan scope baca boleh melihat laporan yang ditugaskan dalam fixture. Hak reviewer tidak memberi hak ubah laporan orang lain. Kode 401 berarti autentikasi diperlukan, dan 403 berarti identitas ada tetapi permintaan di luar kebijakan.

Pada salinan `kontrol-saya.mjs`, ketik guard autentikasi dahulu. Lanjutkan dengan lookup scope dan cek pemilik. Teskan setiap cabang dengan kasus yang wajar. Dalam layanan sebenarnya, policy mengecek penugasan reviewer dan operasi pada database dalam batas yang sama agar ID dari browser tidak menjadi otoritas. Bandingkan [pembanding](kontrol.mjs) dengan prediksi 401 dan 403 untuk dua panggilan CLI.

## Tutorial kecil — Cocokkan pertahanan dengan data

Gunakan placeholder SQL, parsing terstruktur, validasi allowlist untuk nilai berformat tetap, dan perender teks yang sesuai konteks. Hindari penggabungan masukan ke perintah sistem. Kebijakan CSP membatasi sumber script dan framing, tetapi tetap periksa output encoding dan dependensi. Proteksi CSRF bergantung pada cookie, origin dan metode perubahan. Terapkan timeout serta batas badan, sesi dengan masa berlaku, dan pengaturan TLS untuk data dalam perjalanan. Pada alamat keluar yang harus diizinkan aplikasi, gunakan tujuan yang telah ditetapkan dan periksa perubahan tujuan bila redirect diterima.

Tes log dengan field yang diizinkan saja. Gunakan id korelasi yang dihasilkan layanan, status dan operasi. Simpan input sensitif di luar log. Jalankan `node --test 19-cybersecurity/02-kontrol-aplikasi/uji.test.mjs`.

**Mandiri** · Tambah aturan viewer hanya melihat ringkasan dan uji pemilik berbeda, scope kurang serta resource absen. Buat catatan kontrol untuk tiap kolom izin. **Selesai jika** setiap keputusan punya tes izin serta penolakan dan log dapat menjelaskan hasil tanpa data sensitif.

Pelajari [simulasi pembatasan login](../PENCEGAHAN.md#praktikum-pembatasan-login) untuk melihat kontrol yang berjalan sebelum verifikasi kredensial.

**Langkah berikutnya** · [19.03 — Tangani sinyal dan risiko operasi](../03-operasi-defensif/TEORI.md).

**Rujukan** · [R42](../../.internal/research/REFERENSI.md#r42), [OWASP Top 10](https://owasp.org/www-project-top-ten/), [OWASP ASVS](https://asvs.owasp.org/).
