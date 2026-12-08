# Mini Project — Periksa kapasitas pemesanan

Pengelola ruang menunggu sumber kuota sebelum memutuskan apakah pesanan bisa diterima. Buat `pesan.mjs` dan `pesan.test.mjs` di `05-javascript-lanjutan/06-antrean-eksekusi/mini-pesan-saya`. Tulis cara menjalankan dalam `CARA-UJI.md`. Dari akar akademi, jalankan `node --test 05-javascript-lanjutan/06-antrean-eksekusi/mini-pesan-saya/pesan.test.mjs`. Gunakan loader palsu, tanpa jaringan atau timer nyata.

| Kondisi | Setelah panggilan | Setelah Promise selesai |
| --- | --- | --- |
| Loader belum selesai | `mulai`, satu panggilan loader | Tunggu fixture menyelesaikan atau menolak |
| Stok 2, permintaan 2 | `mulai` | `mulai`, `selesai`, hasil `true` |
| Stok 2, permintaan 3 | `mulai` | `mulai`, `selesai`, hasil `false` |
| Loader gagal | `mulai` | Hanya `mulai`, alasan penolakan yang sama |

1. Tulis kontrak yang menerima loader kuota, jumlah yang diminta, dan fungsi pencatat. Loader dipanggil sekali. Catat `mulai` sebelum loader selesai dan `selesai` setelah nilai diterima. Fungsi memberi boolean dari kecukupan kuota.
2. Buat loader lokal yang memberi 2. Uji permintaan 2 dan 3. Simpan jejak ketika loader mengembalikan Promise yang ditolak.
3. Siapkan tes yang mengamati `mulai` tepat setelah memanggil fungsi, kemudian menunggu Promise fungsi. Pada kegagalan, pesan loader harus sampai ke pemanggil dan `selesai` tidak tercatat.
4. Perlihatkan satu perubahan yang membuat tes gagal, misalnya mencatat `selesai` sebelum loader memenuhi hasil. Kembalikan urutannya dan jalankan lagi.

Selesai jika kuota batas, urutan pencatatan, frekuensi pemanggilan, dan penolakan bisa diuji. Jelaskan mana yang harus diuji sebelum `await` dan mana sesudahnya.

**Langkah berikutnya** · [05.07 — Bandingkan loop dengan filter dan map](../07-pilih-dan-petakan/TEORI.md).
