# 27.01 — Memilih pendekatan

**Prasyarat** · [Modul 26](../../26-ai-security/00-panduan.md) dan [keputusan arsitektur](../../18-software-architecture/03-keputusan-desain/TEORI.md).

Pertahankan kontrak bisnis saat mengganti alat. Bandingkan kebutuhan, kemampuan tim, runtime, deploy, observabilitas dan risiko operasional. Nilai sederhana 0–2 membantu menyatakan pertimbangan. Skor tergantung bukti dan bobot pilihan. Angka tinggi tidak menggantikan syarat wajib.

| Opsi | Bukti awal | Biaya yang diperiksa |
| --- | --- | --- |
| PHP/Laravel | HTTP, template, database dan ekosistem backend | Composer, kompatibilitas PHP, migrasi |
| Python/Go | CLI data atau layanan jaringan | runtime, dependency, deployment, concurrency |
| Vue/React Native | rendering web reaktif atau UI perangkat | platform, build, a11y, pengujian |
| Redis/MongoDB | cache ber-TTL atau dokumen queryable | invalidasi, storage, indeks, backup |

## Bangun dan prediksi skor

Bandingkan nilai `fit * 3 + operabilitas + bukti * 2`. Dua kandidat dengan `[2, 1, 1]` mendapat skor sama. Prediksi mana yang unggul saat kandidat lain memiliki `[1, 2, 2]`. Baca [analisis](../lab/analisis.mjs) dan cek urutan pada tie. Tulis satu batas yang mengalahkan skor, misalnya data wajib relasional.

## Latihan mandiri dan debugging

Ambil satu kebutuhan dan buat dua ADR. Ubah satu bobot untuk melihat kapan keputusan berubah dan tulis jenis bukti yang dapat memperbaiki keputusan. Jika nilai bertentangan dengan hasil tes, cek definisi kolom, unit dan prasyarat.

## Bukti penguasaan

Jalankan `node --test 27-spesialisasi-tambahan/lab/analisis.test.mjs`. Serahkan ADR dan satu keputusan yang berubah setelah menguji asumsi. Rujukan [engineering](../../.internal/research/REFERENSI.md#r19) dan [desain keamanan](../../.internal/research/REFERENSI.md#r35).

**Langkah berikutnya** · [27.02 — PHP, Composer dan Laravel](../02-php-dan-laravel/TEORI.md).
