# Perkembangan struktur kode dari satu file

**Tujuan** · Ubah struktur laporan stok dengan langkah kecil dan bukti regresi. Pilih tingkat organisasi yang sesuai jumlah alasan perubahan dan biaya menelusuri program.

## 1. Jadikan perilaku awal dapat diamati

Baca [laporan](../proyek-refactoring/laporan.mjs). Nama `a` dan `b` tidak menjelaskan rak mana yang direpresentasikan. `minimum` berarti batas pesan ulang. Kode menangani stok yang tepat sama dengan batas sebagai cukup. Perilaku ini perlu dicatat sebelum penataan kode.

```sh
node 16-software-engineering/proyek-refactoring/laporan.mjs
node --test 16-software-engineering/proyek-refactoring/laporan.test.mjs
```

Salin berkas program dan tes ke folder kerja dan pertahankan nama keduanya agar tes tetap melihat program di sampingnya. Ubah pembanding `<` ke `<=` di salinan dan prediksi baris yang berubah. Tes seharusnya menangkap bahwa Pensil kini ikut diminta ulang. Pulihkan. Catat bukti gagal untuk memastikan tes akan memberi sinyal saat aturan berubah.

## 2. Pisahkan hitung, format, dan efek keluaran

Mulai dari kasus satu rak. Beri nama data `frontShelf` dan `backShelf`. Definisikan `stockStatus(item)` untuk mengembalikan keputusan. Masukkan hanya data yang dipakai. Gunakan fungsi format yang menerima label rak, nama barang, dan keputusan. Simpan `console.log` di entry point karena itu efek yang terlihat di terminal. Pastikan urutan rak dan barang sama.

Cari angka yang membawa arti domain. Nilai batas di setiap fixture merupakan data item. Konstanta terpisah berguna jika satu ambang dipakai banyak tempat oleh kebijakan yang sama. Beri satuan pada nama angka seperti `unitPriceRupiah` atau `timeoutMs`. Gunakan `camelCase` untuk fungsi dan variabel JavaScript, `PascalCase` untuk class seperti `InventoryReport`, serta nama berkas yang mengikuti kebiasaan proyek. Fungsi bernama kata kerja membantu pembaca menebak efeknya.

Gunakan guard clause jika awal fungsi perlu menangani masukan kosong atau tidak sah. Kembalikan kegagalan domain yang bisa ditindaklanjuti pemanggil. Untuk kegagalan internal, pertahankan sebab yang berguna bagi operator. Saat review, cari kondisi bersarang yang mengulang aturan, parameter yang sering bertukar posisi, dan fungsi yang memerlukan terlalu banyak konteks. Gunakan sebuah objek masukan jika nama field mencegah salah urutan. Pertahankan fungsi sederhana ketika dua parameter sudah jelas.

## 3. Naikkan struktur berdasarkan gejala

| Tingkat | Tanda kebutuhan | Pemisahan dan biayanya |
| --- | --- | --- |
| Satu file | Program kecil, satu entry point, dan sedikit aturan. | Urutan kerja terlihat langsung. Uji putaran pertama di baseline. |
| Functions | Ada perulangan aturan atau perhitungan perlu diuji terpisah. | Ekstrak fungsi bernama tanpa mengubah hasil. Terlalu banyak fungsi kecil menambah lompatan membaca. |
| Multiple files | Aturan dan pencetakan berubah dengan alasan berbeda. | Pindahkan tiap bagian ke berkas terkait. Pertumbuhan berkas perlu nama dan lokasi yang dapat diprediksi. |
| Modules | Bagian lain memerlukan API stabil. | Tentukan ekspor publik dan biarkan helper privat. Menjaga kompatibilitas ekspor memerlukan tes. |
| Layered application | Beberapa entry point memakai aturan dan penyimpanan yang sama. | Pisahkan presentasi, aplikasi, domain dan infrastruktur sesuai kebutuhan. Jaga arah import dan hindari lapisan pass-through. |
| Feature-based application | Perubahan satu fitur tersebar ke terlalu banyak direktori horizontal. | Dekatkan handler, aturan dan tes satu fitur. Putuskan bagian bersama agar aturan tidak tersalin. |
| Modular monolith | Beberapa domain punya pemilik dan perubahan terpisah, dengan satu deployment yang masih sesuai. | Tetapkan API antarfitur dan larangan akses struktur privat. Tes kontrak serta kendala import menambah pemeliharaan. |
| Advanced architecture | Batas jaringan, skala, akses, atau isolasi kegagalan sudah didukung data. | Gunakan port, worker, atau pemisahan deployment sesuai masalah tertentu. Amati konfigurasi, kontrak dan pemulihan tiap batas. |

Pindahkan aturan ke `stok-saya.mjs` hanya setelah batas fungsi dipahami. Panggil dari entry point dan jalankan regresi. Tambahkan unit test untuk stok tepat pada minimum dan stok nol. Periksa apakah aturan dan tampilan bisa berubah secara terpisah tanpa hilangnya informasi penting.

## 4. Tinjau tanda masalah dan dependensi

- **God object** menangani terlalu banyak keputusan dan efek. Tandai dua perubahan yang sebenarnya terpisah. Pecah bagian yang memiliki tes dan alasan perubahan sendiri dahulu.
- **Dead code** terlihat tidak dipakai. Cari referensi, entry point konfigurasi, dan kontrak eksternal sebelum menghapus. Jalankan tes yang melewati pemanggil yang masih didukung.
- **Duplicate logic** perlu diperiksa sebagai aturan yang sama atau kemiripan bentuk. Uji perubahan ambang di semua pemanggil.
- **Formatting** meratakan indentasi dan tanda baca berdasarkan konvensi proyek. **Linting** dapat menangkap kesalahan terpilih seperti nama tidak dikenal atau aturan import. Dari akar jalankan `node --check` pada salinan untuk memeriksa sintaks. Jika lint tersedia, cek aturan dan jalankan pada lingkup perubahan. Tes regresi tetap memeriksa perilaku.
- **Dependensi** memerlukan penggunaan yang jelas, versi yang dikunci, dukungan dan cara menghapusnya. Mulai dengan pembantu bawaan untuk aturan sederhana. Bawa data ukuran paket, akses, dan kontrak bila menambah pustaka.
- **Utang teknis** adalah biaya masa depan yang diterima untuk mencapai hasil sekarang. Catat dampak, pemilik, dan kondisi peninjauan. Pada review, tunjukkan diff dan tes. Pada dokumentasi, tulis entry point, cara reproduksi, serta satu kontrak yang mudah terlewat.

**Mandiri** · Ambil laporan jadwal konsultasi dan pisahkan status dari pencetakan. Tambah format kedua setelah fixture memperlihatkan dua kebutuhan nyata. Mulai dari satu file, lalu pilih titik berhenti dengan menjelaskan perubahan yang lebih mudah, struktur baru yang harus dipelihara, dan tes yang mendukungnya. Kumpulkan baseline, satu kegagalan yang tertangkap, hasil setelah perubahan, dan catatan keputusan melalui [review](../03-review/TEORI.md).
