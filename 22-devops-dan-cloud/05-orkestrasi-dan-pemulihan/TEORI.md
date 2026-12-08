# 22.05 — Orkestrasi, observabilitas, dan pemulihan

**Prasyarat** · [22.04](../04-cloud-dan-iac/TEORI.md), [Kontainer](../02-kontainer/TEORI.md), dan [pemulihan backup](../../14-database-engineering/04-pertumbuhan-dan-pemulihan/TEORI.md).

Pod menjadi unit penempatan. Deployment mengelola versi dan jumlah replika. Service memilih pod melalui selector. Readiness memengaruhi penerimaan trafik. Liveness mengarahkan restart container yang macet. Requests dipakai dalam keputusan penempatan dan limits membatasi konsumsi tertentu. Availability mencatat kemampuan melayani, reliability mencatat perilaku yang dapat diandalkan, dan disaster recovery menangani hilangnya lingkungan atau data. RTO menetapkan target durasi pemulihan. RPO menetapkan seberapa jauh data boleh tertinggal saat dipulihkan.

## Bangun dan baca manifest

Jalankan `kubectl kustomize 22-devops-dan-cloud/05-orkestrasi-dan-pemulihan`. Baca [Deployment](deployment.yaml), [Service](service.yaml), dan [Kustomization](kustomization.yaml). Lacak label pod ke selector Deployment dan Service, targetPort ke nama `http`, lalu probe ke path. Prediksi apa yang terjadi bila selector Service atau nama port berganti sendiri. Rendering memproduksi YAML dan tidak memerlukan cluster.

## Praktik terbimbing

Bila memiliki cluster lokal khusus latihan, muat image `akademi-devops:lab` ke penyimpanan node sesuai petunjuk runtime cluster. `imagePullPolicy: Never` menjaga fixture ini memakai image lokal. Pastikan context menunjuk cluster latihan, lalu gunakan `kubectl apply -k 22-devops-dan-cloud/05-orkestrasi-dan-pemulihan`, periksa `kubectl rollout status deployment/akademi-devops`, `kubectl get pods`, dan `kubectl port-forward service/akademi-devops 18080:8080`. Panggil `curl -fsS http://127.0.0.1:18080/ready`. Bersihkan hanya fixture dengan `kubectl delete -k 22-devops-dan-cloud/05-orkestrasi-dan-pemulihan` pada context yang sama. Tes app tetap dapat dijalankan lokal melalui `node --test 22-devops-dan-cloud/02-kontainer/test/uji.test.mjs`.

## Tutorial kecil — Latih rollout yang gagal lalu pulihkan

Di klaster lokal khusus latihan, catat image, revision dan jumlah replika siap sebelum perubahan. Mulai dari image fixture yang sudah dimuat. Sertakan versi manifest awal sebagai sumber pemulihan. Pada namespace latihan, ubah image ke tag unik yang belum dimuat. Dengan `imagePullPolicy: Never`, konfigurasi ini dapat menghasilkan `ErrImageNeverPull`. Gunakan `kubectl rollout status deployment/akademi-devops --timeout=30s` dan `kubectl get pods` untuk membedakan menunggu biasa dari kondisi gagal. Catat durasi dan kapan kamu memutuskan memulihkan.

Pulihkan dari manifest awal atau lakukan `kubectl rollout undo deployment/akademi-devops`. Jika memakai `undo`, selaraskan manifest deklaratif dengan versi yang dipulihkan sebelum `apply` berikutnya. Tunggu dua replika siap, periksa `live` dan `ready` dari service, lalu catat revision dan waktu pulih. Pada kasus database nyata, uji kompatibilitas versi lama dengan skema saat ini. Untuk pemulihan data, jalankan restore terpisah dan periksa integritas dengan target RTO/RPO.

Gunakan satu log berkorelasi untuk menjelaskan kejadian, satu metrik rasio gagal dan durasi, serta satu trace jika fixture merekam permintaan lewat proxy dan aplikasi. Buat timeline sinyal awal, diagnosis, tindakan, dan pembuktian pulih. Perkirakan biaya pada ukuran biasa dan puncak dengan format per replika per jam, kapasitas simpan, retensi log, serta bandwidth yang dibutuhkan. Bandingkan dengan [model kapasitas](../../20-performance-dan-scalability/03-kapasitas-dan-observabilitas/TEORI.md).

## Latihan mandiri dan debugging

Rancang fallback bila rollout tidak menjadi ready. Gunakan kondisi readiness, rate error, latency, `events`, dan log untuk membedakan image hilang, selector tidak cocok, dan aplikasi tidak sehat. Rancang alert yang menyertakan ambang, jangka waktu dan langkah respons. Buat drill restore data sintetis. Ukur waktu dari publikasi insiden sampai hasil cek. Cocokkan RTO, RPO, dan tes integritas. Untuk deploy lintas versi, sertakan keputusan image sebelumnya dan kompatibilitas migrasi.

## Bukti penguasaan

Simpan hasil `kubectl kustomize 22-devops-dan-cloud/05-orkestrasi-dan-pemulihan` dan cocokkan koneksi antardokumen. Bila cluster tersedia, tambahkan rollout, tes HTTP dan pemulihan. Catat waktu dan batas hasil di jurnal. Rujukan [probe Kubernetes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/) dan [backup PostgreSQL](../../.internal/research/REFERENSI.md#r32).

**Langkah berikutnya** · [Mini Project — Gerbang rilis lokal](../06-mini-project.md).
