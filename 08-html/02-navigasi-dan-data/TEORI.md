# 08.02 — Buat navigasi, gambar, dan tabel data

**Prasyarat** · [08.01](../01-dokumen/TEORI.md). Gunakan alamat relatif seperti pada Modul 02.

## Cara browser menemukan tujuan dan membentuk hubungan

Tautan `<a href="jadwal.html#sore">Jadwal sore</a>` terdiri dari teks bernama, alamat, dan fragmen. Alamat relatif diarahkan dari lokasi dokumen yang sedang dibuka. `./` menunjukkan folder yang sama dan `../` folder induk. Alamat penuh juga menetapkan skema dan host. Fragmen minta browser menemukan `id` yang bersesuaian setelah dokumen dibuka. Anchor tanpa `href` kehilangan fungsi navigasi bawaan. Tulis teks tautan yang menjelaskan tujuannya agar pembaca dapat memilih dari daftar tautan.

`src` meminta sumber yang akan disertakan, seperti gambar. `href` pada anchor memberi tujuan saat pengguna mengaktifkan tautan. Jika gambar menyampaikan informasi, pilih deskripsi berdasarkan fungsi pada halaman. Denah dapat membutuhkan penjelasan singkat arah dan informasi penting tertulis di dekatnya. `figcaption` memberi konteks kepada semua pembaca. `alt` mengisi peran gambar ketika gambar tidak bisa dilihat. Gambar dekoratif memakai `alt=""`. Jika gambar dipakai sebagai satu-satunya isi tautan, nama yang dibaca harus menjelaskan tujuan tautan.

Tabel mencatat hubungan antar-sel. `caption` memberi nama, `thead` mengelompokkan baris kepala, `tbody` menampung isi, `tr` membentuk baris, `th` menandai kepala, dan `td` menyimpan nilai. `scope="col"` menghubungkan kepala dengan sel data di kolomnya. `scope="row"` menamai baris. Tambahkan kepala sesuai arah pembacaan, misalnya pembaca harus bisa menghubungkan “Ruang A”, “Waktu”, dan “09.00” saat berpindah sel. Gunakan CSS untuk menata panel yang tidak mempunyai hubungan tabular.

| Percobaan pada salinan | Prediksi sebelum mencoba | Pengamatan |
| --- | --- | --- |
| Ubah `href="#jadwal"` menjadi `href="#hilang"` | Alamat mendapat fragmen baru tanpa target yang dapat dituju. | Periksa fragmen dan ID dari Elements. |
| Ubah `src` tetapi pertahankan `alt` | Gambar gagal dimuat dan teks alternatif tetap tersedia. | Periksa nama di panel aksesibilitas. |
| Ganti `th scope="col"` dengan `td` | Tampilan sel tetap ada, semantik kepala berubah. | Bandingkan struktur tabel di Accessibility Tree. |

## Tutorial kecil — Pindah ke bagian dan berkas lain

Buat `jadwal-saya.html` di `08-html/02-navigasi-dan-data`. Mulai dari dokumen sah, lalu tambahkan `<h2 id="jadwal">Jadwal hari ini</h2>` dalam `main`. Dalam `nav` sebelum `main`, ketik `<a href="#jadwal">Buka jadwal ruang</a>`. `id` memberi nama unik dalam dokumen dan fragmen `#jadwal` menjadi tujuan. Buka di browser, tekan Tab hingga fokus pada tautan, lalu tekan Enter. Tambahkan tautan `../01-dokumen/contoh.html`. Prediksi ke mana browser berjalan dari posisi berkas sekarang. Uji satu alamat salah dan perbaiki dari lokasi aktual file.

## Tutorial kecil — Hubungkan informasi visual

Tambahkan `figure` dengan `<img src="denah.png" alt="Denah dua ruang berdampingan dari kiri ke kanan">`, lalu `figcaption`. `src` menentukan sumber gambar dan `alt` menyampaikan informasi penting ketika gambar tidak dapat dilihat. Gambar informatif memiliki alternatif yang bermakna. Untuk gambar dekoratif, `alt=""` memberi tahu teknologi bantu untuk melewatinya. Ubah nama sumber pada salinan untuk melihat perilaku saat gambar gagal.

## Tutorial kecil — Beri judul dan kepala tabel

Tulis `table`, `caption`, `thead` dan `tbody`. Pada satu baris `tr` di kepala, gunakan dua `th` dengan `scope="col"` untuk Ruang dan Waktu. Tambahkan satu baris pada badan dengan `th scope="row"` dan `td`. Setelah satu baris cocok, tambah baris B. Jejak hubungan tabelnya adalah judul → kepala kolom → nilai yang bersesuaian. Periksa di tampilan serta Accessibility Tree browser.

**Mandiri** · Buat jadwal peminjaman dengan tiga kolom, kepala baris, satu tautan bagian, satu tautan file lain, dan gambar lokal yang diberi alternatif sesuai kegunaannya. Hapus satu fragmen pada salinan dan tunjukkan perbaikannya. Bandingkan alternatif untuk gambar informatif dan dekoratif. Selesai jika halaman dapat ditelusuri dan informasi tidak bergantung pada memahami posisi visual. Pemeriksaan pembanding tersedia dengan `node --test 08-html/02-navigasi-dan-data/uji.test.mjs`.

**Langkah berikutnya** · [08.03 — Hubungkan label dan masukan pengguna](../03-formulir/TEORI.md).

**Rujukan** · [R26](../../.internal/research/REFERENSI.md#r26), [R27](../../.internal/research/REFERENSI.md#r27).

[Pohon keputusan alternatif gambar W3C WAI](https://www.w3.org/WAI/tutorials/images/decision-tree/), [tabel data W3C WAI](https://www.w3.org/WAI/tutorials/tables/).
