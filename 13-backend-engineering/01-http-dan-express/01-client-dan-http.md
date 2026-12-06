# 01 — Ikuti satu request sebelum menulis server

Target pertama adalah menjelaskan apa yang dikirim klien dan apa yang dikembalikan server. Gambar dua kotak di jurnal. Browser, `curl`, dan Fetch dapat bertindak sebagai klien. Server memilih peran ketika sebuah program mendengarkan permintaan. Untuk `http://127.0.0.1:3000/status?lang=id`, pecah menjadi skema HTTP, alamat loopback, port 3000, path `/status`, dan query `lang=id`. HTTPS membungkus HTTP dengan TLS ketika koneksi perlu dilindungi dalam perjalanan.

Tulis satu kartu request dengan metode GET, target `/status?lang=id` dan header `Accept: application/json`. Di kartu respons tulis status 200 dan `Content-Type: application/json` di bagian header, lalu `{"status":"siap"}` di bagian badan. Header menjelaskan metadata dan status menjelaskan hasil. Balik prediksi menjadi slug absen dan metode yang tidak diizinkan.

| Pertanyaan | Metode dan path | Prediksi |
| --- | --- | --- |
| Kondisi layanan | `GET /status` | 200 dan badan. |
| Cek metadata | `HEAD /status` | 200 dan header. |
| Buat data di rute baca | `POST /status` | 405 dan `Allow`. |
| Rute tak tersedia | `GET /absen` | 404. |

Mulai gunakan kelas 2xx untuk sukses, 3xx untuk arah ulang, 4xx untuk request yang dapat dikoreksi klien, dan 5xx untuk kegagalan server. Status ditentukan kontrak API. `Content-Type` menjelaskan bentuk badan; `Accept` menyatakan jenis hasil yang diinginkan klien. Pada respons HEAD, header tersedia dan badan tidak dikirim. Pada tutorial berikutnya, buat server kecil yang bisa diperiksa dari terminal kedua.

**Langkah berikutnya** · [02 — Tulis server minimum](02-server-minimum.md).
