# 22.01 — Baca konfigurasi YAML sebagai data

**Prasyarat** · [JSON](../../05-javascript-lanjutan/02-json/TEORI.md), [validasi](../../05-javascript-lanjutan/03-penanganan-error/TEORI.md), dan [status shell](../../21-infrastruktur-dan-networking/01-argumen-shell/TEORI.md). Pertimbangkan ini saat masuk konfigurasi pipeline atau deployment. Contoh memakai pembaca Python yang sudah disediakan. Pelajar mengubah YAML.

YAML adalah format serialisasi berbasis teks. Mapping berisi pasangan kunci dan nilai, sequence berisi daftar terurut, dan scalar menyimpan nilai tunggal. Indentasi menghubungkan bagian bertingkat. Gunakan spasi. Tanda `:` yang diikuti spasi memisahkan nama kunci dan nilai. Tanda `-` yang diikuti spasi memulai anggota daftar. Tanda `#` dapat membuka komentar di luar nilai yang dikutip. Kata yang terlihat seperti boolean atau angka dapat dibaca berbeda menurut schema dan parser. Kutip nilai yang harus tetap berupa string. YAML mendeskripsikan data. Program pemakai konfigurasi memilih cara menafsirkannya sebagai workflow.

| Berkas contoh | Jenis | Hasil pembacaan |
| --- | --- | --- |
| `service: toko` | mapping ke string | `toko` |
| `health:` dan anak-anaknya | mapping bertingkat | path dan retries |
| `retries: 2` | scalar numerik | integer 2 |
| `checks:` dan tanda minus | sequence | format lalu smoke |

Baca [contoh](contoh.yml) dan [pembaca](baca.py). Prediksi keluaran tiga baris. Parser membentuk data Python. Script mencetak nama layanan, jumlah percobaan, dan daftar pemeriksaan dipisah koma, dalam urutan itu. Lab diuji dengan PyYAML 6.0.3 dan `safe_load`. Gunakan parser yang sama untuk mengulang hasil. Jika belum tersedia, pasang `PyYAML==6.0.3` di virtual environment Python tersendiri. Pemeriksaan sintaks parser masih perlu diikuti validasi kontrak aplikasi.

```sh
python3 22-devops-dan-cloud/01-konfigurasi-yaml/baca.py 22-devops-dan-cloud/01-konfigurasi-yaml/contoh.yml
```

Isi [starter](latihan.yml) dengan `service` bernilai inventaris, `health` berisi `path` bernilai /status dan `retries` berupa integer 3. Isi `checks` dengan daftar format dan smoke, dalam urutan itu. Gunakan kunci yang unik. Uji dengan perintah di bawah. Ubah sementara `3` menjadi `"3"` di file latihan. Prediksi hasil tes sebelum menjalankan lalu pulihkan.

```sh
python3 22-devops-dan-cloud/01-konfigurasi-yaml/uji.py
```

Jalankan pembaca pada [debug.yml](debug.yml). Cocokkan diagnostic parser dengan indentasi path dan retries. Perbaiki pada file percobaan dan ulangi. Jika alat memberi `ModuleNotFoundError`, periksa interpreter Python dan virtual environment.

**Bukti penguasaan** · Jelaskan bedanya YAML valid dengan konfigurasi yang memenuhi aturan aplikasi. Untuk pertukaran data yang tidak perlu komentar, pertimbangkan JSON. Untuk konfigurasi pipeline, ikuti schema platform dan pisahkan rahasia dari file. Hubungkan bentuk data ini ke [Proyek D](../../.internal/PETA-PROYEK.md).

[R51](../../.internal/research/REFERENSI.md#r51), [R82](../../.internal/research/REFERENSI.md#r82), [R38](../../.internal/research/REFERENSI.md#r38).

**Langkah berikutnya** · [22.02 — Kemas layanan dengan Docker dan Compose](../02-kontainer/TEORI.md).
