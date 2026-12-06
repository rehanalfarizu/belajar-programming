# 10.04 — Lacak permintaan data dan perubahan tampilan

**Prasyarat** · [10.03](../03-penyimpanan/TEORI.md) dan [Fetch dasar](../../05-javascript-lanjutan/12-fetch-dan-validasi/TEORI.md).

## Tutorial kecil — Ambil JSON lokal

Buat `baca-agenda-saya.html` di folder sesi. Tambahkan tombol Muat, paragraf status, dan pengendali klik. Dari akar akademi jalankan `python3 -m http.server 8000 --bind 127.0.0.1 --directory 10-javascript-browser/04-api-dan-rendering`. Buka `http://127.0.0.1:8000/baca-agenda-saya.html`. Dalam callback `async`, set status menjadi `Memuat`, panggil `await fetch("./data.json")`, periksa `response.ok`, dan parse JSON. Baru setelah memeriksa bahwa `items` berupa array string, isi teks nama kegiatan atau buat node daftar dengan `textContent`. Gunakan `try` untuk kegagalan jaringan dan bentuk JSON yang rusak.

Lacak melalui Network. Catat urutan permintaan, status respons dan pengubahan DOM. Ubah sementara `data.json` menjadi nama tidak ditemukan di salinan script dan cocokkan 404 dengan status yang muncul. Uji juga bentuk data salah pada berkas salinan. Gunakan `new URL(location.href)` dan `.searchParams.set("hari", "Senin Siang")`, lalu cek URL hasil. Baca origin yang terdiri dari skema, host, dan port. Pada akses lintas origin, browser memeriksa kebijakan CORS dari respons server. Gunakan aset satu origin untuk praktik ini.

## Tutorial kecil — Amati jalur render

Browser memparse HTML dan CSS, menentukan gaya, menghitung ukuran serta posisi, lalu menggambar dan menyusun hasil. Setelah menerima data, siapkan daftar node di `document.createDocumentFragment()` sebelum menambahkannya ke DOM. Lakukan pengukuran seperti `getBoundingClientRect()` setelah penulisan yang diperlukan, dan pisahkan pengukuran berulang dari perubahan per item. Browser dapat memerlukan penghitungan layout untuk memenuhi pembacaan geometri. `requestAnimationFrame` menyiapkan callback sebelum pembaruan tampilan berikutnya.

Gunakan Performance untuk membandingkan 10 dan 200 baris fiktif dalam dua strategi. Simpan hasil dan varian. Jangan pakai selisih waktu satu kali sebagai bukti pasti. Jika tombol bisa menyalakan beberapa permintaan, siapkan id permintaan atau pembatalan melalui `AbortController` agar hasil lama tidak menimpa yang baru.

**Mandiri** · Buat tampilan data agenda dengan keadaan memuat, berhasil kosong, berhasil berisi, dan gagal. Uji klik dua kali dan hasil yang tiba terbalik dengan fixture. Selesai jika log Network, status DOM dan tes keputusan dapat dijelaskan. Jalankan `node 10-javascript-browser/04-api-dan-rendering/contoh.mjs` serta `node --test 10-javascript-browser/04-api-dan-rendering/uji.test.mjs`.

**Langkah berikutnya** · [Mini Project — Agenda tersimpan](../05-mini-project.md).

**Rujukan** · [R79](../../.internal/research/REFERENSI.md#r79), [R80](../../.internal/research/REFERENSI.md#r80), [R81](../../.internal/research/REFERENSI.md#r81).
