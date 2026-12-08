# 16.02 — Perbaiki struktur tanpa mengubah kontrak

**Prasyarat** · [16.01](../01-kebutuhan/TEORI.md) dan pemisahan modul JavaScript.

## Tutorial kecil — Buat baseline melalui entry point

Baca [laporan stok](../proyek-refactoring/laporan.mjs). Sebelum menyunting salinan, jalankan kedua perintah dari akar akademi.

```sh
node 16-software-engineering/proyek-refactoring/laporan.mjs
node --test 16-software-engineering/proyek-refactoring/laporan.test.mjs
```

Telusuri data, aturan, format, dan pencetakan. Simpan output, urutan baris, perlakuan nol, dan perlakuan nilai tepat batas. Pindahkan satu nama variabel yang membingungkan dalam salinan. Uji lagi. Selanjutnya pisahkan aturan yang muncul dua kali menjadi satu fungsi setelah kamu membuktikan kedua pemanggilan memang memiliki kontrak yang sama. Rumus pembanding, angka batas, dan kebijakan nol menjadi bagian tes regresi.

## Tutorial kecil — Pilih abstraksi dari perubahan nyata

SRP meminta alasan perubahan yang selaras pada satu unit. OCP membantu menambah variasi lewat batas yang stabil saat variasi benar-benar ada. LSP membantu memastikan pengganti memenuhi harapan pemanggil. ISP meminta kontrak kecil sesuai penggunaan, dan DIP menjaga aturan inti bergantung pada kontrak, sementara detail menggantikan implementasi di balik kontrak itu. Pada laporan kecil, fungsi biasa sering mencukupi. Cocokkan DRY dengan aturan yang sama, KISS dengan tingkat bentuk kode yang diperlukan, dan YAGNI dengan kebutuhan kini. Tambahkan strategi atau port bila ada pemanggil kedua, kebutuhan pengujian, atau risiko terukur.

Ikuti [perkembangan struktur kode](STRUKTUR-KODE.md) untuk menata laporan bertahap dan menguji dampak tiap perubahan. Gunakan [panduan prinsip pemrograman](PRINSIP.md) untuk memilih satu masalah, menguji perubahan kecil, dan mengerjakan variasi dari file kosong.

**Debugging** · Ganti pembanding inklusif pada salinan dan cari kasus batas yang menangkapnya. Pulihkan dan tahan perubahan besar sampai satu respons bisa dijelaskan. **Mandiri** · Pisahkan logika pemformatan dari tampilan untuk laporan ketersediaan kursi. Pastikan entry point tetap menghasilkan teks sesuai kontrak. **Selesai jika** baseline dan uji ulang cocok serta arah dependensi dan biaya modul tambahan dapat diperiksa.

**Langkah berikutnya** · [16.03 — Tinjau perubahan dan kompatibilitas](../03-review/TEORI.md).

**Rujukan** · [R19](../../.internal/research/REFERENSI.md#r19).
