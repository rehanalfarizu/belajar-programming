# 05.09 — Lacak properti instance dan metode class

**Tujuan** · Jelaskan arah pencarian properti dan bedakan state privat dari metode yang digunakan bersama.

**Prasyarat** · [05.08 — Uraikan properti dan buat salinan dangkal](../08-salin-dan-uraikan-data/TEORI.md), [05.04 — Lacak scope dan state dalam closure](../04-scope-dan-closure/TEORI.md).

[Contoh](contoh.mjs) · [Latihan](latihan.mjs) · [Debugging](debug.mjs) · [Tes](uji.test.mjs)

## Pahami cara kerjanya

Sebuah instance adalah object yang dihasilkan dengan memanggil constructor menggunakan `new`. JavaScript mencari properti pada object dahulu, lalu mengikuti prototype chain. Prototype adalah object yang dipakai sebagai rujukan pencarian berikut. Class menyediakan bentuk sintaks untuk mengatur constructor dan metode. Untuk metode reguler contoh, `Object.getPrototypeOf(instance)` menunjuk ke `ClassName.prototype`. Dengan demikian dua instance dapat memiliki state terpisah sementara metode didefinisikan satu kali.

`this` pada pemanggilan `counter.take()` merujuk ke penerima counter. Nama dengan `#` adalah field privat yang hanya dapat diakses di dalam deklarasi class. `get remaining()` adalah getter, sehingga pemanggil membaca `counter.remaining` tanpa tanda kurung. Untuk menghitung satu output dari satu input, fungsi biasa cukup. Class membantu ketika kontrak perlu state dan operasi yang mengatur perubahan state.

## Tutorial kecil — Pisahkan keadaan dua instance

Buat `rak-saya.mjs` di `05-javascript-lanjutan/09-class-dan-prototipe`. Simpan dan jalankan `node 05-javascript-lanjutan/09-class-dan-prototipe/rak-saya.mjs` dari akar akademi setiap kali menguji satu perubahan.

Buat Class rak. Mulai dari constructor dan baca bidang melalui getter. Setelah dua instance terlihat memiliki jumlah berbeda, tambahkan metode untuk mengambil satu barang.

```js
class Shelf {
  #count;

  constructor(count) {
    this.#count = count;
  }

  get count() {
    return this.#count;
  }

  takeOne() {
    if (this.#count > 0) this.#count -= 1;
    return this.#count;
  }
}

const first = new Shelf(2);
const second = new Shelf(0);
console.log(first.takeOne(), second.count);
console.log(Object.getPrototypeOf(first) === Shelf.prototype);
```

Keluaran `1 0` dan `true`. `new` membuat instance baru, `this` di metode merujuk ke penerima, dan `#count` milik setiap instance. Prediksi apa yang terjadi setelah A diambil dua kali lagi. Untuk debug, bandingkan `first.takeOne === second.takeOne` dengan jumlah kedua instance. Jelaskan bagaimana metode bersama masih dapat memperbarui state terpisah.

## Baca kode, telusuri, dan prediksi

Tabel berikut menelusuri `StockCounter` pada `contoh.mjs`, dengan stok awal 2 dan 1. Ia memakai metode `take()` serta getter `remaining`. Tutorial `Shelf` pada `rak-saya.mjs` memakai `takeOne()` dan `count`; jangan menerapkan nama metode tabel langsung pada instance Shelf.

| Langkah | State counter pertama | State kedua | Efek |
| --- | --- | --- | --- |
| new dengan 2 dan 1 | 2 | 1 | State masing-masing |
| `first.take()` | 1 | 1 | true |
| baca `first.remaining` | 1 | 1 | 1 |
| bandingkan prototipe | 1 | 1 | true |

Prediksi hasil take berikutnya untuk counter pertama dan pembacaan state kedua. Tulis prediksimu sebelum membuka hasil. Jalankan dari terminal pada akar repositori.

```sh
node 05-javascript-lanjutan/09-class-dan-prototipe/contoh.mjs
```

<details>
<summary>Periksa hasil contoh</summary>

```text
true 1 1
true
```

</details>

## Praktik terbimbing

Pada tutorial `Shelf` di `rak-saya.mjs`, gunakan dua instance yang sudah dibuat dan bandingkan `first.takeOne === second.takeOne`. Periksa juga `typeof first.takeOne` untuk memastikan yang dibandingkan merupakan fungsi. Nama `take` dimiliki contoh `StockCounter` pada berkas pembanding. Membandingkan `first.take === second.take` pada Shelf justru dapat membandingkan dua undefined dan menghasilkan true yang tidak membuktikan metode bersama. Tunjukkan state masing-masing sebelum dan sesudah satu pemanggilan.

## Latihan mandiri

Implementasikan class `StockCounter`. Constructor menerima bilangan bulat aman nonnegatif. Getter `remaining` memberi stok. Metode `take()` mengurangi satu jika stok positif dan mengembalikan true. Pada stok nol kembalikan false tanpa perubahan. Dua instance menyimpan state sendiri.

```sh
node --test 05-javascript-lanjutan/09-class-dan-prototipe/uji.test.mjs
```

Starter yang belum dikerjakan menghasilkan kegagalan. Simpan jawaban, baca perbedaan hasil, lalu ulangi tes.

## Praktikum — Pisahkan keadaan instance dari metode

Buat pencatat A dengan stok 1 dan B dengan stok 2. Panggil `A.take(), A.take(), B.take()`. Harapannya `true`, `false`, `true`, dengan sisa A 0 dan B 1. Bandingkan `A.take === B.take` pada metode class biasa. Metode dapat dibagi lewat prototipe, sedangkan keadaan disimpan per instance. Pada salinan, coba `const take = A.take` lalu panggil fungsi. Periksa hubungan `this` dengan bentuk `A.take()`.

Dalam variasi mandiri, buat kuota yang bisa dikembalikan ke nilai awal dan uji dua instance serta batas nol. Bandingkan class dengan closure dari 05.04.

## Debugging

Jalankan `node 05-javascript-lanjutan/09-class-dan-prototipe/debug.mjs` dan catat hasil awal. Debug mencetak stok kedua tidak sesuai karena state global dibagi dua instance. Periksa deklarasi dan gunakan state per instance. Uji counter awal nol setelah memperbaiki.

## Evaluasi dan penerapan

Tunjukkan lima langkah dua instance dengan input awal berbeda. Bandingkan class dengan closure materi sebelumnya dan pilih satu untuk aplikasi yang perlu menyimpan state privat.

**Penerapan** · Model state dapat dipakai untuk simulasi inventaris lokal. Stok yang dibagi antarproses nanti memerlukan transaksi.

Catat prediksi, hasil tes dan penjelasan di [jurnal](../../30-progres-belajar/JURNAL.md). Gunakan [petunjuk bertingkat](../../30-progres-belajar/TUTOR.md) bila perlu.

**Remedial** · Buat dua kolom state dan satu kotak metode bersama. Tarik panah dari setiap pemanggilan ke state penerimanya.

**Langkah berikutnya** · [05.10 — Minta hasil bertahap dari generator](../10-iterator-dan-generator/TEORI.md).

**Rujukan** · [R18](../../.internal/research/REFERENSI.md#r18), [R46](../../.internal/research/REFERENSI.md#r46), [R86](../../.internal/research/REFERENSI.md#r86), [R19](../../.internal/research/REFERENSI.md#r19).
