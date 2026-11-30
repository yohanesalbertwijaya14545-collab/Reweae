# Catatan Refactor: lebih mudah dibaca untuk pemula

Tujuan: kode lebih mudah diikuti oleh orang yang baru belajar Next.js, **tanpa mengubah tampilan maupun perilaku**.
`globals.css` tidak disentuh, semua class dan struktur HTML sama persis.

## Urutan baca yang disarankan

1. `src/app/layout.tsx`: kerangka semua halaman dan urutan provider.
2. `src/app/page.tsx`: halaman paling sederhana (beranda).
3. `src/data/mockData.ts`: data demo yang dipakai semua halaman.
4. `src/components/ProductCard.tsx`: komponen dan props.
5. `src/app/item/[id]/page.tsx`: halaman dinamis (`[id]`).
6. `src/components/CatalogView.tsx`: state, filter, dan membaca URL (`useSearchParams`).
7. `src/components/CartProvider.tsx` → `src/hooks/useCartLines.ts` → `src/app/cart/page.tsx` → `src/app/checkout/page.tsx`: alur belanja.
8. `src/components/AuthProvider.tsx` → `src/app/api/auth/*`: alur login.

## Apa yang diubah

| Masalah sebelumnya | Sekarang |
|---|---|
| Satu baris JSX sangat panjang (checkout, seller, profil, navbar) | JSX dipecah per baris dan per komponen kecil |
| `checkout/page.tsx` berisi semuanya dalam 65 baris, beberapa baris lebih dari 1.000 karakter | Halaman 91 baris yang lebih longgar dan tinggal menyusun `components/checkout/*` |
| `seller/page.tsx` satu file berisi dua form dan daftar | `components/seller/*` (3 komponen) |
| Cara baca `localStorage` ditulis berulang di 5 file, key-nya tersebar | `lib/storage.ts` (semua key satu tempat) dan hook `useSellerProducts` |
| Perhitungan baris keranjang disalin di keranjang dan checkout | Hook `useCartLines` |
| Voucher memakai angka ajaib (`< 1` berarti persen) | `lib/checkout.ts` dengan tipe `percent` / `nominal` |
| Status sukses checkout dicek dengan `message.startsWith("Pesanan demo")` | State `successMessage` terpisah dari `error` |
| Navbar mengurus pencarian, tema, dan dropdown sekaligus | `Navbar.tsx` + `ProfileMenu.tsx` + hook `useTheme` |
| Review pesanan disimpan di satu object besar di halaman | `OrderCard.tsx` dengan state sendiri |
| Validasi profil ditulis ulang di route API | `validateProfile()` di `lib/validation.ts` |
| Nama pendek (`p`, `e`, `q`, `r`) dan komentar yang minim | Nama yang menjelaskan diri, komentar singkat berbahasa Indonesia |

## Perbaikan kecil yang ikut terjadi

- `next.config.ts`: domain `images.unsplash.com` ditambahkan. Data demo memakai Unsplash, tetapi sebelumnya hanya `picsum.photos` yang diizinkan, sehingga `next/image` akan menolak foto produk.
- `ProductGallery`: `key` memakai nomor urut. Produk Hoodie memakai URL yang sama untuk foto utama dan foto minus, sehingga React memberi peringatan *duplicate key*.
- Error tipe `TS2783` di `orders/page.tsx` (membuat `next build` gagal) hilang sebagai efek memindahkan state ulasan ke `OrderCard`.
- Cabang "Masuk/Daftar" di `Navbar` dihapus karena tidak pernah tampil (Navbar hanya dirender setelah login oleh `AppShell`).

## Hal yang sengaja tidak diubah

- `globals.css` (agar tampilan terjamin sama).
- Nama key `localStorage` (data yang sudah tersimpan di browser tetap terbaca).
- Pesan error API dan teks di layar.
- `CartItemRow` memakai `next/image`; jika penjual memasukkan URL foto dari domain lain, gambar di keranjang bisa ditolak Next.js. Ini sudah ada sebelumnya. Solusinya menambahkan `unoptimized` seperti di `ProductCard`.

## Cara memeriksa

Tidak ada dependensi baru. Jalankan seperti biasa: `npm install` lalu `npm run dev`.
