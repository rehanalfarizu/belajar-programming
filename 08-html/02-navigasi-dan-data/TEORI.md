# 08.02 — Buat navigasi, gambar, dan tabel data

**Prasyarat** · [08.01](../01-dokumen/TEORI.md). Gunakan alamat relatif seperti pada Modul 02.

## Tutorial kecil — Pindah ke bagian dan berkas lain

Buat `jadwal-saya.html` di `08-html/02-navigasi-dan-data`. Mulai dari dokumen sah, lalu tambahkan `<h2 id="jadwal">Jadwal hari ini</h2>` dalam `main`. Dalam `nav` sebelum `main`, ketik `<a href="#jadwal">Buka jadwal ruang</a>`. `id` memberi nama unik dalam dokumen dan fragmen `#jadwal` menjadi tujuan. Buka di browser, tekan Tab hingga fokus pada tautan, lalu tekan Enter. Tambahkan tautan `../01-dokumen/contoh.html`. Prediksi ke mana browser berjalan dari posisi berkas sekarang. Uji satu alamat salah dan perbaiki dari lokasi aktual file.

## Tutorial kecil — Hubungkan informasi visual

Tambahkan `figure` dengan `<img src="denah.png" alt="Denah dua ruang berdampingan dari kiri ke kanan">`, lalu `figcaption`. `src` menentukan sumber gambar dan `alt` menyampaikan informasi penting ketika gambar tidak dapat dilihat. Gambar informatif memiliki alternatif yang bermakna. Untuk gambar dekoratif, `alt=""` memberi tahu teknologi bantu untuk melewatinya. Ubah nama sumber pada salinan untuk melihat perilaku saat gambar gagal.

## Tutorial kecil — Beri judul dan kepala tabel

Tulis `table`, `caption`, `thead` dan `tbody`. Pada satu baris `tr` di kepala, gunakan dua `th` dengan `scope="col"` untuk Ruang dan Waktu. Tambahkan satu baris pada badan dengan `th scope="row"` dan `td`. Setelah satu baris cocok, tambah baris B. Jejak hubungan tabelnya adalah judul → kepala kolom → nilai yang bersesuaian. Periksa di tampilan serta Accessibility Tree browser.

**Mandiri** · Buat jadwal peminjaman dengan tiga kolom, kepala baris, satu tautan bagian, satu tautan file lain, dan gambar lokal yang diberi alternatif sesuai kegunaannya. Hapus satu fragmen pada salinan dan tunjukkan perbaikannya. Bandingkan alternatif untuk gambar informatif dan dekoratif. Selesai jika halaman dapat ditelusuri dan informasi tidak bergantung pada memahami posisi visual. Pemeriksaan pembanding tersedia dengan `node --test 08-html/02-navigasi-dan-data/uji.test.mjs`.

**Langkah berikutnya** · [08.03 — Hubungkan label dan masukan pengguna](../03-formulir/TEORI.md).

**Rujukan** · [R26](../../.internal/research/REFERENSI.md#r26), [R27](../../.internal/research/REFERENSI.md#r27).
