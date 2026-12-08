# Mini Project · Isi rak dengan karton

**Prasyarat** · [While dan alasan berhenti](TEORI.md). Kamu dapat memperbarui keadaan serta penghitung, menelusuri nol putaran dan menjelaskan kondisi mencapai atau melampaui target.

## Kebutuhan dan tempat kerja

Gudang menerima karton berisi empat barang. Pengisian berhenti ketika stok mencapai atau melampaui target. Stok awal serta target adalah bilangan bulat nonnegatif yang disimpan di sumber. Cetak banyak karton pada baris pertama dan stok akhir pada baris kedua. Jangan mengatur stok awal menjadi nol jika kebutuhan menyatakan sudah ada barang di rak.

Di Explorer, buat `mini-stok-saya.js` dari berkas kosong pada folder `03-javascript-dasar/08-perulangan-while` jika belum ada. Jika sudah ada pekerjaan, pertahankan dan baca dahulu. Untuk mengulang, buat nama baru dan sesuaikan perintah. Tidak ada tes otomatis khusus untuk file proyek ini; verifikasi memakai source, tabel jejak dan kasus yang dinyatakan.

## Tonggak pengerjaan dan verifikasi

1. **Rencana.** Tuliskan data masuk, kondisi lanjut, perubahan satu putaran dan dua keluaran. Pilih nilai awal penghitung karton yang cocok ketika rak sudah memenuhi target. Telusuri stok 6,10,14 untuk target 12 sebelum mengetik implementasi.
2. **Implementasi.** Bangun satu loop berdasarkan rencana. Simpan dengan **⌘S**. Dari akar akademi, jalankan perintah berikut untuk file yang kamu buat.

```sh
node 03-javascript-dasar/08-perulangan-while/mini-stok-saya.js
```

3. **Variasi.** Setelah kasus pertama cocok, ubah hanya stok awal serta target sesuai tabel. Simpan, prediksi dan jalankan tiap kasus. Jangan mengganti angka hasil yang dicetak secara langsung.

| Stok awal | Target | Karton | Stok akhir | Alasan berhenti |
| --- | --- | --- | --- | --- |
| 6 | 12 | 2 | 14 | Penambahan kedua melampaui target |
| 4 | 12 | 2 | 12 | Penambahan kedua tepat mencapai target |
| 12 | 12 | 0 | 12 | Keadaan awal sudah cukup |
| 14 | 12 | 0 | 14 | Keadaan awal sudah melampaui target |
| 0 | 0 | 0 | 0 | Tidak perlu pengisian |

Baca kodenya bersama tabel. Tunjukkan bahwa stok akhir berasal dari stok awal dan penambahan karton. Jika kartu penghitung bertambah tetapi stok tetap, kondisi belum mempunyai kemajuan yang diperlukan. Jika stok 12 target 12 masih menerima satu karton, periksa pembanding dan waktu pengujian kondisi.

## Dokumentasi dan evaluasi

Pada catatan proyek milikmu atau [jurnal](../../30-progres-belajar/JURNAL.md), tulis kebutuhan singkat, path serta perintah yang dijalankan, hasil lima kasus, jejak satu kasus dan satu diagnosis. Jelaskan asumsi isi karton positif yang membuat proses berhenti. Nyatakan tingkat bantuan. Jangan menandai bukti yang belum dikerjakan.

Nilai tiap dimensi 0 bila belum ada bukti,1 bila sebagian,2 bila seluruh bukti sesuai. Maksimum 8, target minimal 6 dengan logika pengulangan dan alasan berhenti masing-masing 2.

| Dimensi | Bukti untuk nilai 2 |
| --- | --- |
| Logika pengulangan | Source memakai kondisi, stok awal asli, pembaruan stok dan penghitung yang mengikuti kebutuhan |
| Hasil | Dua baris sesuai seluruh lima kasus tanpa mengganti literal jawaban |
| Alasan berhenti | Jejak menunjukkan kondisi gagal, nol karton untuk stok sama/melebihi target, serta asumsi dosis positif |
| Dokumentasi dan diagnosis | Perintah, prediksi/aktual, satu perbaikan dan bantuan dicatat secara dapat diulang |

**Selesai jika** seluruh kasus benar dan kamu dapat menjelaskan loop dari kebutuhan, termasuk mengapa stok awal 14 tetap 14 tanpa karton. Latihan berikutnya akan memisahkan pekerjaan menjadi fungsi bernama.

**Langkah berikutnya** · [03.09 — Pisahkan hitungan ke dalam fungsi](../09-fungsi/TEORI.md).
