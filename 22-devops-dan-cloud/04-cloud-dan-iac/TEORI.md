# 22.04 — Rencanakan cloud, IAM, dan Terraform

**Prasyarat** · [22.03](../03-ci-dan-rilis/TEORI.md) dan [kapasitas](../../20-performance-dan-scalability/03-kapasitas-dan-observabilitas/TEORI.md).

Cloud menawarkan compute, storage, jaringan, dan layanan terkelola seperti database. IaaS memberi kendali lebih atas mesin. PaaS memberi runtime terkelola. SaaS dipakai sebagai aplikasi. Pembagian tanggung jawab bergantung pada model dan layanan. IAM menentukan identitas, tindakan, resource dan kondisi. Pisahkan akun pembaca log, identitas deploy staging, dan peran produksi. Gunakan kredensial berumur pendek di lingkungan nyata. Nilai biaya storage, egress, database, compute, dan observabilitas dengan unit terpisah.

## Bangun model lokal

Salin [main.tf](main.tf) ke direktori sementara. Baca `variable`, `validation`, `resource` dan `output`. Prediksi CPU, RAM dan koneksi DB untuk 2 dan 3 replika sebelum menjalankan.

~~~sh
terraform fmt -check
terraform init -input=false
terraform validate
terraform plan -input=false -var 'replicas=3'
terraform plan -input=false -var 'replicas=0'
~~~

Resource `terraform_data` tersedia dari Terraform dan tidak menghubungi API cloud. Plan membandingkan konfigurasi dengan state dan menyatakan tindakan yang diperlukan. Jalankan dari salinan. Setelah memeriksa plan, coba `terraform apply -auto-approve -var 'replicas=3'` pada salinan yang hanya berisi fixture lokal ini, baca `terraform output -json release_plan`, lalu buat plan lagi dan cek perbedaan. State dan plan dapat memuat data sensitif pada penggunaan nyata. Simpan state di lokasi terkelola dengan enkripsi, locking, dan akses minimum.

## Latihan mandiri dan debugging

Hitung biaya latihan dengan harga contoh dalam satuan tetap. Kalikan egress dengan ukuran respons dan transaksi per bulan. Masukkan hanya unit yang benar. Buat tabel IAM `identitas | tindakan | resource | kondisi | bukti penolakan`. Modelkan akses produksi terbatas ke job yang sudah lolos persetujuan. Tambah validasi untuk koneksi DB saat tumbuh. Prediksi apa yang terjadi jika beberapa replika masing-masing membuka pool penuh. Jika `validate` gagal, periksa direktori, format, versi dan inisialisasi sebelum mengganti konfigurasi.

## Bukti penguasaan

Jalankan `terraform validate` serta kedua plan. Serahkan hasil output valid, diagnostic input di luar batas, biaya tiga skenario, dan matriks IAM. Rujukan [Terraform](../../.internal/research/REFERENSI.md#r39), [terraform_data](https://developer.hashicorp.com/terraform/language/resources/terraform-data), serta [otorisasi defensif](../../.internal/research/REFERENSI.md#r42).

**Langkah berikutnya** · [22.05 — Orkestrasi dan pemulihan](../05-orkestrasi-dan-pemulihan/TEORI.md).
