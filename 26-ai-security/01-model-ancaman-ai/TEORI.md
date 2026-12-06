# 26.01 — Model ancaman alur AI

**Prasyarat** · [Modul 25](../../25-ai-engineering/00-panduan.md) dan [threat modeling](../../19-cybersecurity/01-model-ancaman/TEORI.md).

Pada sistem AI, instruksi dapat bercampur dengan input langsung pengguna, dokumen yang diambil, dan hasil tool. Prompt injection langsung berasal dari input pada titik chat, sedangkan bentuk tidak langsung masuk melalui data eksternal. Jailbreak adalah upaya memengaruhi batas perilaku model. Risiko operasional muncul saat output dipercaya untuk mengubah state, memperoleh data atau berpindah tenant tanpa kontrol aplikasi.

## Bangun peta batas

Gambar pengguna → aplikasi → retrieval → model → validator → alat → pengguna. Beri warna atau label untuk kredensial, informasi publik, dokumen internal dan rencana tindakan. Buat matriks ringkas `sumber | tindakan yang diperkenankan | kontrol server | bukti denial`. Prediksi siapa yang boleh melihat dokumen internal bila output menyebut sebuah identitas. Ambil identitas dari sesi tepercaya.

## Praktik terbimbing

Buka [kebijakan](../lab/kebijakan.mjs) dan isi tabel untuk proposal nama asing, sumber yang belum ditinjau, serta reviewer berbeda tim. Lacak proses sampai keputusan. Gunakan proposal fiktif dengan nama yang tidak diizinkan untuk tes kontrak. Tulis kebijakan yang berlaku juga ketika kemampuan model berubah.

## Latihan mandiri dan debugging

Buat aset lain berupa log audit dan kontribusi dataset. Beri ancaman kebocoran, output tidak tepercaya dan supply chain untuk model, dependency, dataset serta plugin. Dokumentasikan versi, checksum atau provenance saat tersedia, persetujuan perubahan, dan cara menonaktifkan alat bila temuannya berubah. Jika model menjawab benar tetapi aplikasi mengambil rute salah, telusuri policy dan batas konfigurasi.

## Bukti penguasaan

Jalankan `node --test 26-ai-security/lab/uji.test.mjs`. Serahkan tiga invariant, satu alur denial, dan satu risiko residual. Rujukan [OWASP Gen AI](../../.internal/research/REFERENSI.md#r36) dan [ASVS](../../.internal/research/REFERENSI.md#r35).

**Langkah berikutnya** · [26.02 — Provenance, retrieval dan izin](../02-retrieval-dan-izin/TEORI.md).
