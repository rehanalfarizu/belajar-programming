# 04 — Mini Project · Label untuk layar antrean

**Prasyarat** · [02.03 — Bilangan biner dan teks](03-bit-byte-dan-teks/TEORI.md).

Layar antrean menerima label dengan batas tiga byte UTF-8. Tim meminta catatan yang membuktikan label mana yang muat. Buat `mini-label-saya.md` di folder modul dan dua berkas uji yang kamu beri nama sendiri.

## Aturan dan bukti

Batasnya inklusif. Label sepanjang 1–3 byte muat, dan 4 byte atau lebih melampaui batas. Berkas kosong tidak memberi label untuk ditampilkan. Pada tahap awal, tulis label tanpa newline. Prediksi dahulu, lalu ukur byte dan jelaskan keputusan.

| Kondisi | Tanda yang perlu dibuktikan |
| --- | --- |
| Data biasa | `AB` memakai dua byte dan muat. |
| Melampaui batas | `Aéé` memakai lima byte jika setiap `é` adalah U+00E9. |
| Tepat batas | Pilih sendiri label tiga byte dan buktikan hasilnya dari dua folder kerja. |
| Kosong | Buat satu file kosong dan tunjukkan cara membedakan hasil nol dari kegagalan membuka file. |
| Format berubah | Tambahkan newline pada salinan label yang tepat batas. Periksa apakah keputusan ikut berubah. |

## Pengerjaan

1. Tulis batas, nama berkas, dan prediksi untuk `AB` serta `Aéé`. Gunakan `é` sebagai U+00E9.
2. Buat dua berkas dengan metode yang kamu pelajari, masing-masing hanya berisi satu label. Periksa lokasi dengan `pwd` dan ukur kedua berkas dari terminal.
3. Tentukan keputusan berdasarkan ukuran. Tambahkan label yang pas tiga byte dan ulangi pemeriksaan dari folder modul.
4. Buat satu dugaan mengapa editor dan terminal bisa memberi kesan berbeda tentang panjang label. Uji varian dengan newline dan dokumentasikan hasilnya.

Untuk setiap baris laporan, sertakan file, prediksi, perintah, hasil aktual, dan keputusan. Jika `wc` melaporkan file tidak ditemukan, periksa `pwd` dan nama file sebelum menafsirkan angka. Mini Project selesai ketika orang lain dapat menjalankan ulang kasus dari catatanmu dan kamu bisa menjelaskan perbedaan batas inklusif, nol byte, dan kegagalan path.

**Langkah berikutnya** · [05 — Final Project](05-final-project.md).
