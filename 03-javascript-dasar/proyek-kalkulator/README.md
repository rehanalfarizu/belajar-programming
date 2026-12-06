# P01 — Kalkulator sederhana

Seorang pedagang ingin memeriksa hitungan satu operasi. Buat fungsi JavaScript yang menerima operasi dan dua bilangan bulat dengan nilai absolut maksimal satu juta. Operasi yang didukung ialah tambah, kurang, kali, dan bagi. Operasi bagi dengan pembagi nol mengembalikan `null`. Nama operasi di luar daftar juga mengembalikan `null`. Pemanggil sudah memastikan kedua operand memenuhi batas input.

**Prasyarat** · [03.09 — Fungsi](../09-fungsi/TEORI.md) dan [04.02 — Algoritma keranjang](../../04-logika-dan-problem-solving/02-algoritma-keranjang/TEORI.md).

## Langkah pengerjaan

1. Tulis tabel berisi operasi, dua operand, dan hasil. Sertakan operasi salah dan pembagi nol. Batasi implementasi pada satu fungsi agar aksi yang diuji mudah diperiksa.
2. Isi TODO di [kalkulator.mjs](kalkulator.mjs) dengan fungsi `calculate(operation, left, right)`. Tahan input dan output pada batas fungsi. Pakai `"tambah"`, `"kurang"`, `"kali"`, atau `"bagi"` sebagai nilai input operasi.
3. Jalankan tes di bawah. Tambah satu tes yang akan menangkap kekeliruan urutan operand.
4. Buat demonstrasi dengan menyalin satu pemanggilan tes dan jelaskan alur keputusan. Tunjukkan satu kasus yang menghasilkan `null`. Di jurnal, jelaskan mengapa pemisahan UI dan logika hitung membantu pengujian saat proyek kelak berkembang.

```sh
node --test 03-javascript-dasar/proyek-kalkulator/kalkulator.test.mjs
```

**Kriteria penerimaan** · Empat operasi memberi hasil numerik yang benar, pembagian nol dan operasi tak dikenal memberi `null`, dan pemanggil menerima hasil melalui `return`. Bukti akhir mencakup tes tambahan dan demonstrasi yang kamu jelaskan sendiri.
