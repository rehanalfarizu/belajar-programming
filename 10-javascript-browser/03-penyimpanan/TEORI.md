# 10.03 — Pertahankan state dengan storage

**Prasyarat** · [10.02](../02-event-dan-dom/TEORI.md) serta JSON Modul 05.

## Model mental — State, serialisasi, dan batas origin

State adalah nilai yang sedang dipercaya UI. DOM menampilkan state. Penyimpanan browser menyimpan representasi string yang bisa ditawarkan ketika aplikasi dibuka lagi. Pisahkan tiga langkah. Baca nilai dari storage, validasi hasil parsing, lalu putuskan state aktif. `getItem` memberi `null` untuk kunci absen. String `"null"` tetap harus diurai dan diperiksa seperti data lain. Simpan versi kontrak pada nama kunci sehingga fixture lama bisa dikenali.

Dua origin berbeda jika skema, host, atau port berbeda. Untuk melihatnya, buka halaman latihan pada dua port loopback. Simpan pilihan di port pertama, lalu amati kunci pada port kedua. Pada dua tab dari origin yang sama, perubahan `localStorage` dapat memunculkan `storage` event pada dokumen lain yang berbagi area penyimpanan. Pada tab penulis, perbarui state secara langsung. Jika data perlu konsisten antar pengguna dan perangkat, rancang sumber di server. [HTML Standard · Web storage](https://html.spec.whatwg.org/multipage/webstorage.html).

## Tutorial kecil — Simpan satu pilihan

Buat salinan halaman agenda sebagai `agenda-simpan-saya.html` dalam folder sesi. Untuk uji storage yang konsisten, jalankan dari akar `python3 -m http.server 8000 --bind 127.0.0.1 --directory 10-javascript-browser/03-penyimpanan`, lalu buka `http://127.0.0.1:8000/agenda-simpan-saya.html`. Port merupakan bagian origin. Gunakan port konsisten selama uji.

Pada callback, simpan id melalui `localStorage.setItem("agenda.selection.v1", JSON.stringify(id))` setelah dinyatakan valid. Browser menyimpan string. Pada awal pemuatan, panggil `getItem`, parse dengan `JSON.parse`, dan pastikan hasil id termasuk daftar yang tersedia. Bila tak tersedia, tampilkan keadaan awal. Ketik penulisan dulu, baca key di tab Application, kemudian tambah pemulihan saat reload.

| Kondisi | Baca | Perilaku |
| --- | --- | --- |
| Kunci belum ada | `null` | Tidak ada pilihan. |
| String JSON `"a"` | Id a | Pulihkan bila id masih sah. |
| Dokumen `{` | `SyntaxError` | Pulihkan keadaan awal. |
| Izin atau kuota menghalangi | Storage bisa melempar | State sesi tetap berguna dan pengguna menerima status singkat. |

Coba `sessionStorage` pada percobaan terpisah. Bandingkan reload pada tab yang sama dan tab baru yang dibuka langsung. `localStorage` dibagi pada origin yang sama dan bertahan lebih lama. `sessionStorage` berhubungan dengan origin dan sesi tab. `file:` memiliki perilaku storage yang tidak seragam, sehingga praktik memakai HTTP lokal. Gunakan data fiktif dan simpan pilihan UI sederhana. Token dan rahasia tetap berada di mekanisme yang sesuai konteks keamanan.

**Mandiri** · Simpan kategori agenda, tambahkan tombol Hapus pilihan yang hanya menghapus satu kunci, dan uji data hilang, rusak, serta kategori dari versi lama. Selesai jika kamu dapat menunjukkan jejak reload dan menjelaskan kapan state dalam memori cukup. Fixture berjalan memakai `node 10-javascript-browser/03-penyimpanan/contoh.mjs`, dengan pemeriksaan `node --test 10-javascript-browser/03-penyimpanan/uji.test.mjs`.

**Langkah berikutnya** · [10.04 — Lacak permintaan data dan perubahan tampilan](../04-api-dan-rendering/TEORI.md).

**Rujukan** · [R26](../../.internal/research/REFERENSI.md#r26), [R47](../../.internal/research/REFERENSI.md#r47).
