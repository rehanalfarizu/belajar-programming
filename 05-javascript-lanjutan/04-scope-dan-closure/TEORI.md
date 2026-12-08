# 05.04 — Lacak scope dan state dalam closure

**Tujuan** · Prediksi perubahan state privat untuk dua fungsi yang dikembalikan.

**Prasyarat** · [03.09 — Pisahkan hitungan ke dalam fungsi](../../03-javascript-dasar/09-fungsi/TEORI.md), [05.03 — Bedakan error parsing dan validasi](../03-penanganan-error/TEORI.md).

[Contoh](contoh.mjs) · [Starter](latihan.mjs) · [Tes](uji.test.mjs) · [Debugging](debug.mjs)

## Pahami cara kerjanya

Lexical scope berarti pencarian nama mengikuti posisi deklarasi dalam teks program. Execution context mencatat keadaan yang diperlukan ketika kode dijalankan. Pada pemanggilan sinkron, call stack menampung rangkaian panggilan aktif. Setelah fungsi kembali, frame panggilannya selesai. Fungsi yang dikembalikan masih bisa mengakses binding dari lingkungan tempat fungsi itu dibuat. Gabungan fungsi dan akses ke lingkungan itu disebut closure.

Dalam contoh, setiap panggilan `createCounter` menyimpan state yang berbeda. Pemanggil menerima fungsi dan bisa memperbarui state melalui fungsi tersebut. Memperbarui binding yang bertahan antar-pemanggilan merupakan efek samping. Runtime memakai garbage collector untuk mereklamasi penyimpanan nilai yang sudah tidak dapat dijangkau. Lokasi fisik binding adalah keputusan implementasi. Sepanjang fungsi masih terjangkau, jangan mengasumsikan data yang masih dibutuhkannya langsung hilang ketika fungsi pembentuknya kembali.

Hoisting adalah istilah untuk perilaku sebagian deklarasi yang bisa terlihat sebelum baris deklarasi dijalankan. Fungsi deklaratif dapat dipanggil lebih awal di scope yang sesuai. Binding `let` sudah ada sejak awal blok tetapi tidak dapat dibaca sebelum inisialisasi. Masa itu disebut temporal dead zone, dan pembacaan menghasilkan ReferenceError.

## Tutorial kecil — Lacak nama pada dua blok

Buat `scope-saya.mjs` di folder `05-javascript-lanjutan/04-scope-dan-closure`. Gunakan nama yang sama untuk dua label pada dua lingkup. Ketik definisi luar dan cetakan terakhir terlebih dahulu. Tambahkan blok di antaranya dan prediksi urutan kedua keluaran.

```js
const label = "luar";

{
  const label = "dalam";
  console.log(label);
}

console.log(label);
```

Jalankan `node 05-javascript-lanjutan/04-scope-dan-closure/scope-saya.mjs` dari akar. Pada blok dalam, nama terdekat mengarah ke label `dalam`. Di luar blok, nama mengarah ke label `luar`. Pindahkan sementara cetakan dalam ke sebelum `const` dalam. Pada posisi itu, nama lokal sudah berada dalam lingkupnya dan belum diinisialisasi. Amati `ReferenceError`, kembalikan cetakan ke bawah deklarasi, dan uji lagi.

## Tutorial kecil — Ikuti dua state closure

Pada `closure-saya.mjs` di folder yang sama, tulis fungsi yang menerima nilai awal. Di dalamnya, buat variabel langkah dan kembalikan fungsi yang menambah dua. Dalam contoh ini fungsi yang dikembalikan adalah nilai hasil. Kurung pada pemanggilan `first()` kemudian menjalankan nilai fungsi itu.

```js
function createStep(start) {
  let current = start;
  return function step() {
    current = current + 2;
    return current;
  };
}

const first = createStep(0);
const second = createStep(10);
console.log(first());
console.log(second());
console.log(first());
```

Jalankan `node 05-javascript-lanjutan/04-scope-dan-closure/closure-saya.mjs`. Prediksi `2`, `12`, dan `4` dari dua kolom state. Uji dengan nilai awal kedua fungsi sama. Setelah panggilan pertama pada A, B masih harus berangkat dari nilai awalnya. Pada salinan lain, buat satu variabel yang dipakai bersama di luar fungsi pembentuk dan lihat kapan jejak menyimpang. Kembalikan variabel ke badan fungsi pembentuk agar tiap panggilan punya penyimpanan tersendiri.

## Baca simbol dan lacak evaluasi

| Bagian | Peran |
| --- | --- |
| `let count = start` | Pengikatan state untuk setiap panggilan pembentuk |
| `return function increment() { ... }` | Mengembalikan nilai berupa fungsi |
| `const first = createCounter(0);` | Menyimpan fungsi hasil panggilan |
| `first()` | Memanggil fungsi yang sebelumnya disimpan |

| Panggilan | State first | State second | Output |
| --- | --- | --- | --- |
| Bentuk kedua fungsi | 0 | 10 | — |
| first() | 1 | 10 | 1 |
| second() | 1 | 11 | 11 |
| first() | 2 | 11 | 2 |

Prediksi hasil jika pemanggilan kedua diganti `first()`. Jelaskan nilai mana yang akan tetap 10. Catat jawaban sebelum menjalankan contoh dari akar repositori.

```sh
node 05-javascript-lanjutan/04-scope-dan-closure/contoh.mjs
```

<details>
<summary>Periksa output setelah membuat prediksi</summary>

```text
1
11
2
```

</details>

## Praktik terbimbing

Pasang breakpoint dalam increment. Amati `count` pada dua pemanggilan dari pembentuk yang berbeda. Cocokkan dengan tabel.

## Latihan mandiri

Lengkapi `makeCounter(start)` agar mengembalikan fungsi tanpa argumen. Panggilan pertama mengembalikan `start + 1`, berikutnya terus bertambah satu. Input mulai dari bilangan bulat −1000 sampai 1000 dengan maksimal 1000 panggilan per fungsi. Buat dua counter dengan input sama dan buktikan bahwa state tetap terpisah.

```sh
node --test 05-javascript-lanjutan/04-scope-dan-closure/uji.test.mjs
```

Simpan perubahan sebelum menguji lagi. Tes pada starter kosong diharapkan gagal.

## Praktikum — Dua instance dan dua cara berbagi state

Bentuk `A = makeCounter(0)` dan `B = makeCounter(0)`. Prediksi `A(), A(), B(), A()`, lalu catat state A dan B sebelum serta sesudah setiap pemanggilan. Harapannya 1, 2, 1, dan 3. Closure membawa pengikatan milik panggilan factory. Jika B menghasilkan 3, periksa apakah pembaruan terjadi pada variabel luar.

Pada salinan, buat `const C = A` setelah empat langkah di atas. Bandingkan `C()` dan `A()`. Kedua nama merujuk fungsi yang sama, sehingga hasil berikutnya 4 dan 5. Dalam latihan mandiri baru, buat factory untuk melacak giliran tersisa pada dua loket. Tentukan perilaku saat nol dan buktikan satu loket tidak mengurangi giliran milik loket lain.

## Debugging

Jalankan `node 05-javascript-lanjutan/04-scope-dan-closure/debug.mjs`. Hasil awal menunjukkan fungsi kedua ikut memakai hitungan fungsi pertama. Cari posisi deklarasi state. Pindahkan state ke scope yang cocok dan buktikan hasil panggilan `1, 1, 2`. Jika muncul ReferenceError, periksa kapan pengikatan diinisialisasi dan blok mana yang memilikinya.

## Bukti penguasaan

Jelaskan mengapa frame panggilan selesai tetapi nilai masih tersedia. Ketika cukup menghitung satu nilai sekali, jelaskan kenapa fungsi biasa lebih sederhana. Catat output, penjelasan, tingkat bantuan, dan tes di [jurnal](../../30-progres-belajar/JURNAL.md).

**Penerapan** · Closure dapat menyimpan state penomoran lokal. Nomor yang harus unik lintas proses membutuhkan sumber state bersama.

**Remedial** · Ulangi tabel telusur pada satu input dan ubah hanya satu bagian kode. Jika masih buntu, minta [petunjuk konseptual](../../30-progres-belajar/TUTOR.md).

**Langkah berikutnya** · [05.05 — Tunggu hasil dengan Promise dan await](../05-promise-dan-await/TEORI.md).

**Rujukan** · [R08](../../.internal/research/REFERENSI.md#r08), [R45](../../.internal/research/REFERENSI.md#r45), [R46](../../.internal/research/REFERENSI.md#r46).
