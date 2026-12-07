# Merdeka Membaca

Perpustakaan digital gratis dengan katalog pilihan, pencarian ke Project Gutenberg, dan direktori perpustakaan digital. Antarmuka tersedia dalam Bahasa Indonesia dan Inggris. Bahasa antarmuka dapat dipilih secara terpisah dari bahasa ebook.

## Jalankan

Perlu Node.js dan Python 3. Situs tidak membutuhkan instalasi dependensi.

```sh
npm start
```

Server pengembangan menyajikan folder `public/` pada port `3000`. Untuk publikasi dengan hosting statis, gunakan `public/` sebagai direktori situs. Untuk pengecekan sintaks JavaScript, jalankan `npm run check`.

## Koleksi

Entri, kategori, tag, dan tautan sumber dikelola di `public/catalog.js`. Rentang usia dan jenjang merupakan rekomendasi untuk membantu memilih bacaan. Simpanan disimpan pada browser perangkat.

Pencarian Gutenberg meminta judul domain publik melalui Gutendex. Situs menyediakan tautan ke katalog Gutenberg jika layanan itu tidak bisa dijangkau. Koleksi pilihan dan direktori sumber tetap tampil tanpa layanan pencarian. Penyedia menentukan akses, format yang tersedia, dan ketentuan hak cipta setiap ebook.
