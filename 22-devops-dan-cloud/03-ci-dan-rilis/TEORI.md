# 22.03 — Susun CI dan rilis

**Prasyarat** · [22.02](../02-kontainer/TEORI.md) dan [Git](../../07-git-dan-github/00-panduan.md).

CI memeriksa perubahan. Tahap rilis mengikat hasil ke artefak dan versi. Continuous delivery menyiapkan artefak yang dapat dideploy. Continuous deployment melakukan promosi otomatis sesuai aturan. Pisahkan tugas build, test, publish, dan deploy. Gunakan izin minimum, artefak immutable, approval lingkungan yang sesuai, dan catatan siapa merilis versi apa. Untuk deploy nyata, tinjau action dan gunakan commit SHA yang diverifikasi. Tag mayor dipakai pada contoh pembacaan.

## Bangun gerbang lokal

Ketik dua perintah ini secara berurutan. Prediksi kode keluar pada tes dari fixture sebelum mengubah satu assertion di salinan.

~~~sh
node --test 22-devops-dan-cloud/02-kontainer/test/uji.test.mjs
docker compose -f 22-devops-dan-cloud/02-kontainer/compose.yml config --quiet
~~~

Baca [workflow](workflow-contoh.yml). Cari event, job, runner, step, dan izin. Ikuti alur pull request dari checkout hingga validasi config. Tampilan default menggunakan nama file contoh agar pembacaan tidak memicu workflow. Untuk uji runner GitHub, salin contoh ke `.github/workflows` pada repositori latihan yang kamu kelola. Jalankan dengan commit yang membuat satu pemeriksaan gagal, pulihkan, kemudian cocokkan log kedua run. Tahap ini memakai permission baca dan tidak menerbitkan artefak ke layanan eksternal.

## Latihan mandiri dan debugging

Gambar tahap artifact build, pemeriksaan kebijakan, staging, promosi, dan rollback. Bandingkan rolling, blue-green, dan canary pada dua versi dengan kontrak API sama. Tulis aturan `lanjut/hentikan` untuk rasio error dan readiness. Cek runtime, direktori kerja, izin token dan perintah lokal saat runner gagal. Rollback memakai identitas image sebelumnya. Jaga migrasi DB tetap kompatibel sampai trafik stabil.

## Bukti penguasaan

Jalankan `node --test 22-devops-dan-cloud/02-kontainer/test/uji.test.mjs`. Serahkan graph job, log verifikasi lokal, dan skenario promosi serta rollback. Jika memakai runner GitHub, catat ID run dan izin pekerjaan pada repo latihan. Rujukan [GitHub Actions](../../.internal/research/REFERENSI.md#r38) dan [workflow Node](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs).

**Langkah berikutnya** · [22.04 — Cloud, IAM, dan Terraform](../04-cloud-dan-iac/TEORI.md).
