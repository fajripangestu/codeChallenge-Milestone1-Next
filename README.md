# asliShop — Katalog Produk

Katalog produk responsif dengan filter bertingkat untuk kategori, sub-kategori, dan merek. Filter tersimpan pada URL sehingga pilihan tetap aktif setelah halaman dimuat ulang.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

## Teknologi

- React + Vite
- React Router DOM Data API (`createBrowserRouter` dan `loader`)
- Tailwind CSS
- Filter URL menggunakan query parameters (tanpa database atau state management eksternal)

## Screenshot

Tampilan awal menampilkan semua produk; sub-kategori dan merek baru aktif setelah pilihan induknya dibuat.

![Tampilan awal katalog dengan seluruh produk](./public/screenshots/catalog.png)

Contoh filter Electronics → Laptop → Apple, yang tersimpan di URL dan menampilkan produk yang cocok.

![Katalog dengan filter kategori, sub-kategori, dan merek](./public/screenshots/catalog-filtered.png)
