# Panduan gambar produk Reware

## File database demo
Buka `src/data/mockData.ts`. Setiap objek produk memiliki `photos` dan `defectPhotos` sendiri, sehingga gambar tidak dibuat otomatis/acak lagi.

Contoh:
```ts
{
  title: "Kemeja Flannel Kotak Merah",
  // ...data produk lain
  photos: ["/products/kemeja-flannel-merah.jpg"], // Foto utama kemeja flannel merah
  defectPhotos: [], // Foto minus/cacat; kosong jika tidak ada
}
```

## Cara memakai foto sendiri (disarankan)
1. Buat folder `public/products/`.
2. Taruh gambar di sana, misalnya `kemeja-flannel-merah.jpg`.
3. Di `src/data/mockData.ts`, ubah URL pada `photos` menjadi `/products/kemeja-flannel-merah.jpg`.
4. Gunakan nama file yang deskriptif dan satu foto utama yang berbeda untuk setiap produk.

## Peta foto produk demo
- Produk 1 — `Kemeja Flannel Kotak Merah`: foto utama kemeja flannel.
- Produk 2 — `Jaket Denim Oversize Vintage`: foto utama jaket denim; `defectPhotos` untuk detail/minus.
- Produk 3 — `Celana Cargo Hitam Y2K`: foto utama celana.
- Produk 4 — `Dress Floral Midi`: foto utama dress.
- Produk 5 — `Hoodie Crewneck Abu`: foto utama hoodie; `defectPhotos` untuk foto kondisi/minus.
- Produk 6 — `Sneakers Canvas Putih`: foto utama sneakers.
- Produk 7 — `Kaos Band Vintage 90s`: foto utama kaos.
- Produk 8 — `Rok Plisket Krem`: foto utama rok.

Saat ini foto demo memakai gambar Unsplash lewat fungsi kecil `unsplash("photo-...")` di bagian atas `mockData.ts` (hasilnya URL Unsplash lengkap) dan memerlukan internet. Path lokal seperti `"/products/kemeja.jpg"` boleh ditulis langsung tanpa fungsi itu. Untuk presentasi yang stabil/offline, unduh foto yang kamu punya izin pakai ke `public/products/`, lalu ganti URL dengan path lokal.

## Warna dan tampilan
- Warna tema: `src/app/globals.css`, bagian `WARNA TEMA` (`:root` dan `:root[data-theme="dark"]`).
- Ukuran dan bentuk kategori: bagian `KATEGORI BERGAMBAR` di file CSS yang sama.
- Gambar dan tulisan panel login: `src/components/LoginForm.tsx`.
- Tata letak navbar: `src/components/Navbar.tsx`.
