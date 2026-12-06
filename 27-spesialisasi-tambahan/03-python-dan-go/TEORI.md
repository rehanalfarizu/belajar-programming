# 27.03 — Python dan Go

Jika bahasanya masih baru, mulai dengan latihan menulis dan menjalankan satu berkas. [Ketik program Go dari berkas kosong](../06-golang-dasar/TUTORIAL.md#1-jalankan-program-pertama).

**Prasyarat** · [27.02](../02-php-dan-laravel/TEORI.md), [parser Rust](../../23-rust-engineering/03-model-dan-parser/TEORI.md).

Python memakai indentasi, list/dict, exceptions, iterator, context manager dan modul. Annotation mendukung pembacaan dan type checker, sedangkan validasi runtime tetap dilakukan oleh program. `venv` mengisolasi dependency. Go mengompilasi kode, memiliki package, tipe, interface implisit, return error eksplisit, goroutine dan channel. `go.mod` menetapkan modul dan versi bahasa. Go cocok untuk pendekatan layanan dan CLI berbinary, Python untuk tooling dengan ekosistem yang sesuai.

## Bangun parser dan handler

~~~python
hasil = {}
for sku, unit in [("A", 2), ("A", 3)]:
    hasil[sku] = hasil.get(sku, 0) + unit
print(hasil)
~~~

Bandingkan [ringkas](../lab/python/ringkas.py) dengan parser Rust. Lacak angka negatif dan baris kosong. Baca [handler Go](../lab/go/handler.go). Prediksi 200 dan 404, lalu cek `httptest` tanpa port publik. Jelaskan manfaat memisahkan parsing, penanganan error, dan akses IO.

## Praktik dan debugging

Jalankan `python3 27-spesialisasi-tambahan/lab/python/test_ringkas.py`. Untuk Go, jalankan `go -C 27-spesialisasi-tambahan/lab/go test ./...` dengan Go ≥ 1.22. Tambah input kosong Python dan metode HTTP salah Go pada salinan. Buat pembacaan file memakai `with` Python dan eksperimen `context.WithTimeout` serta channel pada Go. Periksa apakah goroutine berhenti. Bila tes gagal, periksa import, interpreter, package dan kode respons.

## Bukti penguasaan

Jalankan `python3 27-spesialisasi-tambahan/lab/python/test_ringkas.py` dan perintah `go test`. Catat kesamaan dan perbedaan kontrak serta opsi yang cocok untuk operasi. Rujukan [Python](../../.internal/research/REFERENSI.md#r68) dan [Go](../../.internal/research/REFERENSI.md#r69).

**Langkah berikutnya** · [27.04 — Vue, React Native dan Jest](../04-vue-native-dan-jest/TEORI.md).
