# 10.04 — Lacak permintaan data dan perubahan tampilan

**Prasyarat** · [10.03](../03-penyimpanan/TEORI.md) dan [Fetch dasar](../../05-javascript-lanjutan/12-fetch-dan-validasi/TEORI.md).

## Model mental — Pisahkan respons jaringan dan perubahan tampilan

Tulis empat keadaan dengan nama yang jelas, yaitu belum dimuat, memuat, sukses, dan gagal. Sukses boleh berisi daftar kosong. Tombol dan teks status memakai keadaan yang sama. `fetch` menghasilkan Promise respons. Status HTTP yang menyatakan kegagalan masih bisa datang sebagai respons, sedangkan kegagalan jaringan dapat menolak Promise. Periksa `response.ok`, kemudian bentuk data kelas latihan setelah parsing.

Saat pengguna menekan tombol dua kali, permintaan pertama dapat selesai belakangan. Buat dua loader fiktif. Catat permintaan A, lalu B. Selesaikan B dengan agenda Senin dan A dengan agenda Minggu. Keluaran yang diharapkan mengikuti B. Pada salinan, beri nomor meningkat pada setiap klik dan bandingkan nomor lokal sebelum mengubah state, termasuk pada jalur error. `AbortController` dapat menghentikan permintaan lama bagi adapter yang mendukung sinyal. Uji data usang tetap diabaikan jika upaya pembatalan terlambat.

Untuk diagnosis render, pisahkan log waktu jaringan, parsing, dan perubahan DOM. Event handler, callback Promise dan frame berada dalam urutan runtime yang dapat diukur. Analisis 10 dan 200 baris fiktif dengan dataset sama serta beberapa pengulangan. Catat apakah gejala berasal dari jaringan atau kerja yang dilakukan setelah data tiba.

## Tutorial kecil — Ambil JSON lokal

Buat `baca-agenda-saya.html` di folder sesi. Tambahkan tombol Muat, paragraf status, dan pengendali klik. Dari akar akademi jalankan `python3 -m http.server 8000 --bind 127.0.0.1 --directory 10-javascript-browser/04-api-dan-rendering`. Buka `http://127.0.0.1:8000/baca-agenda-saya.html`. Dalam callback `async`, set status menjadi `Memuat`, panggil `await fetch("./data.json")`, periksa `response.ok`, dan parse JSON. Baru setelah memeriksa bahwa `items` berupa array string, isi teks nama kegiatan atau buat node daftar dengan `textContent`. Gunakan `try` untuk kegagalan jaringan dan bentuk JSON yang rusak.

Lacak melalui Network. Catat urutan permintaan, status respons dan pengubahan DOM. Ubah sementara `data.json` menjadi nama tidak ditemukan di salinan script dan cocokkan 404 dengan status yang muncul. Uji juga bentuk data salah pada berkas salinan. Gunakan `new URL(location.href)` dan `.searchParams.set("hari", "Senin Siang")`, lalu cek URL hasil. Baca origin yang terdiri dari skema, host, dan port. Pada akses lintas origin, browser memeriksa kebijakan CORS dari respons server. Gunakan aset satu origin untuk praktik ini.

Sesudah versi sendiri berjalan, buka [pembanding browser](contoh.html) melalui server yang sama. Klik Muat agenda untuk memperoleh dua kegiatan dari [fixture JSON](data.json). Versi pembanding menonaktifkan tombol selama memuat. Uji permintaan ulang sesudah hasil ditampilkan, lalu bandingkan strategi tombol aktif yang membatalkan atau mengabaikan respons lama. Pada salinan, coba fixture kosong, angka di dalam daftar, dan status 404. Hasil sukses kosong menampilkan `Tidak ada agenda.`. Kesalahan menampilkan `Jadwal gagal dimuat.` dan tombol kembali aktif.

## Tutorial kecil — Amati jalur render

Browser memparse HTML dan CSS, menentukan gaya, menghitung ukuran serta posisi, lalu menggambar dan menyusun hasil. Setelah menerima data, siapkan daftar node di `document.createDocumentFragment()` sebelum menambahkannya ke DOM. Lakukan pengukuran seperti `getBoundingClientRect()` setelah penulisan yang diperlukan, dan pisahkan pengukuran berulang dari perubahan per item. Browser dapat memerlukan penghitungan layout untuk memenuhi pembacaan geometri. `requestAnimationFrame` menyiapkan callback sebelum pembaruan tampilan berikutnya.

Gunakan Performance untuk membandingkan 10 dan 200 baris fiktif dalam dua strategi. Simpan hasil dan varian. Jangan pakai selisih waktu satu kali sebagai bukti pasti. Jika tombol bisa menyalakan beberapa permintaan, siapkan id permintaan atau pembatalan melalui `AbortController` agar hasil lama tidak menimpa yang baru.

**Mandiri** · Buat tampilan data agenda dengan keadaan memuat, berhasil kosong, berhasil berisi, dan gagal. Uji klik dua kali dan hasil yang tiba terbalik dengan fixture. Selesai jika log Network, status DOM dan tes keputusan dapat dijelaskan. Jalankan `node 10-javascript-browser/04-api-dan-rendering/contoh.mjs` serta `node --test 10-javascript-browser/04-api-dan-rendering/uji.test.mjs`.

**Langkah berikutnya** · [Mini Project — Agenda tersimpan](../05-mini-project.md).

**Rujukan** · [R79](../../.internal/research/REFERENSI.md#r79), [R80](../../.internal/research/REFERENSI.md#r80), [R81](../../.internal/research/REFERENSI.md#r81).
