# 22.02 — Kemas layanan dengan Docker dan Compose

**Prasyarat** · [22.01](../01-konfigurasi-yaml/TEORI.md) dan [proxy dan kesiapan](../../21-infrastruktur-dan-networking/04-proxy-dan-pengelolaan/TEORI.md).

Image mengemas filesystem dan metadata. Container menjalankan proses dari image dengan isolasi yang dikendalikan host. Dockerfile berlapis. Build context menentukan berkas yang terlihat saat build. Volume menyimpan data di luar writable layer. Jaringan Compose memberi nama DNS antarservis pada jaringan yang sama. Mapping loopback host membuka akses lokal. `EXPOSE` mendokumentasikan port internal. Ia tidak membuat port host tersedia sendiri.

## Bangun dari proses lokal

Mulai `node 22-devops-dan-cloud/02-kontainer/layanan/server.mjs` pada terminal latihan, lalu jalankan `curl -i http://127.0.0.1:8080/ready` dari terminal kedua. Jika port terpakai, set `PORT=18080` di terminal pertama dan sesuaikan URL. Prediksi respons `/live`, `/ready`, `/`, dan `/absen`. Hentikan proses dengan Ctrl+C. Baca [spesifikasi tes](test/uji.test.mjs).

## Praktik terbimbing

Baca [Dockerfile](Dockerfile) lapis demi lapis. Stage pertama menguji Node. Stage final menyalin hanya layanan, menetapkan user `node`, dan menjalankan server. `.dockerignore` membatasi context. Baca [Compose](compose.yml). Jalankan `docker compose -f 22-devops-dan-cloud/02-kontainer/compose.yml config --quiet` untuk memeriksa konfigurasi. Dengan engine latihan aktif, jalankan `docker compose -f 22-devops-dan-cloud/02-kontainer/compose.yml up --build -d --wait`, lanjut `curl -fsS http://127.0.0.1:8080/`, `docker compose -f 22-devops-dan-cloud/02-kontainer/compose.yml logs app`, dan akhiri dengan `docker compose -f 22-devops-dan-cloud/02-kontainer/compose.yml down`.

## Latihan mandiri dan debugging

Ubah hanya host port, lalu prediksi perbedaan klien host dan klien di jaringan container. Tambah layanan kedua dalam project latihan yang mengakses `http://app:8080/ready`. Rancang mount volume data sintetis pada salinan dengan path tulis khusus. Periksa apakah data tetap ada setelah container diganti. Bila healthcheck gagal, cek bind di dalam container, konfigurasi `PORT`, status layanan, dan pemetaan host. Jangan menyalin token ke context atau image. Bandingkan tag image dengan digest dan dokumentasikan cara mengunci digest saat merilis.

## Bukti penguasaan

Jalankan `node --test 22-devops-dan-cloud/02-kontainer/test/uji.test.mjs`. Serahkan bukti host lokal, hasil inspeksi image dan status Compose sesuai alat yang tersedia. Tandai pemeriksaan yang hanya merender konfigurasi. Rujukan [model container Docker](../../.internal/research/REFERENSI.md#r33) dan [multi-stage build](https://docs.docker.com/build/building/multi-stage/).

**Langkah berikutnya** · [22.03 — Susun CI dan rilis](../03-ci-dan-rilis/TEORI.md).
