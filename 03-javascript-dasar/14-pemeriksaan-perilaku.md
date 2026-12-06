# 14 — Tulis pemeriksaan yang melaporkan hasil

**Tujuan** · Ubah satu pemeriksaan manual menjadi perbandingan yang dijalankan oleh program.

**Prasyarat** · [Fungsi](09-fungsi/TEORI.md), [percabangan](06-kondisi/TEORI.md), dan [switch](13-pilihan-switch/TEORI.md).

Masalahnya adalah lupa membandingkan hasil setiap kali kode berubah. Pengujian manual meminta manusia membaca keluaran. Di tutorial ini, program membandingkan hasil aktual dengan hasil yang sudah diputuskan. Setiap kasus perlu masukan, harapan, hasil aktual, dan laporan.

Buat `uji-perilaku-saya.js` di folder `03-javascript-dasar`, ketik fungsi hitung lebih dulu, lalu periksa fungsi itu dengan mencetak satu hasil. Setelah cocok, ganti cetakan langsung dengan pemeriksaan berikut.

```js
function isiKotak(jumlahKotak) {
  return jumlahKotak * 6;
}

const harapan = 12;
const hasil = isiKotak(2);
if (hasil === harapan) {
  console.log("LULUS: dua kotak");
} else {
  console.log("GAGAL: dua kotak");
  console.log(hasil);
}
```

Jalankan `node 03-javascript-dasar/uji-perilaku-saya.js` dari akar. `===` membandingkan nilai sekaligus tipe. Awalnya harapan 12 dan hasil 12, sehingga baris `LULUS: dua kotak` muncul. Ubah sementara `* 6` menjadi `* 5`, prediksi keluaran, dan jalankan. Hasil 10 harus menghasilkan `GAGAL: dua kotak` diikuti angka 10. Pulihkan fungsi dan jalankan lagi. Output ini merupakan laporan yang harus kamu baca. Runner khusus yang menghitung kegagalan dan menggunakan status keluar dikenalkan dalam materi pengujian lanjutan.

**Praktik mandiri** · Di file yang sama, tambahkan kasus nol kotak dan satu kasus untuk memastikan perubahan rumus yang menambah satu akan terdeteksi. Masukan berupa jumlah kotak bulat nonnegatif. Rancang fungsi pemanggil pemeriksaan agar kasus tambahan dapat diberi nama dan dijalankan dari satu tempat jika pengulangan mulai mengganggu. Perlihatkan satu laporan gagal sungguhan, pemulihan, dan hasil semua kasus sesudahnya.

**Langkah berikutnya** · [15 — Final Project](15-final-project.md).
