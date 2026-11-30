# Panduan Reware untuk Pemula dan Presentasi

Panduan ini menjelaskan **file mana yang diedit**, serta bagaimana login, registrasi, dan penambahan produk bekerja. Gunakan bersama project di VS Code.

## 1. Cara membaca folder project

```text
rewear/
├── public/                    # Gambar/logo statis yang bisa dibuka browser
│   └── products/              # Letakkan foto produk di sini (buat folder jika belum ada)
├── src/
│   ├── app/                   # Halaman berdasarkan URL dan API
│   │   ├── page.tsx           # Beranda: http://localhost:3000/
│   │   ├── login/page.tsx     # Halaman login
│   │   ├── register/page.tsx  # Halaman registrasi
│   │   ├── profile/page.tsx   # Edit profil
│   │   ├── seller/page.tsx    # Halaman toko (menyusun komponen di components/seller/)
│   │   ├── catalog/page.tsx   # Katalog produk
│   │   ├── cart/ checkout/    # Keranjang dan checkout
│   │   ├── orders/ chat/      # Pesanan dan chat (demo)
│   │   ├── item/[id]/page.tsx # Detail produk (alamat berubah-ubah: /item/1, /item/2, ...)
│   │   └── api/auth/          # Endpoint server untuk autentikasi
│   ├── components/            # Potongan UI yang dipakai ulang
│   │   ├── Navbar.tsx         # Navbar, ikon, pencarian
│   │   ├── ProfileMenu.tsx    # Menu akun di navbar (profil, tema, keluar)
│   │   ├── LoginForm.tsx      # Form login
│   │   ├── RegisterForm.tsx   # Form registrasi
│   │   ├── AuthProvider.tsx   # Status user yang sedang login
│   │   ├── RequireAuth.tsx    # Mengarahkan user yang belum login
│   │   ├── ProductCard.tsx    # Kartu produk
│   │   ├── CartProvider.tsx   # Data keranjang
│   │   ├── checkout/          # Bagian-bagian halaman checkout (alamat, kurir, voucher, ...)
│   │   └── seller/            # Bagian-bagian halaman toko (nama toko, form posting, daftar)
│   ├── hooks/                 # Logika React yang dipakai ulang (nama diawali "use")
│   │   ├── useSellerProducts.ts  # Produk buatan penjual (localStorage)
│   │   ├── useCartLines.ts       # Isi keranjang + data produk + subtotal
│   │   └── useTheme.ts           # Tema terang/gelap
│   ├── data/mockData.ts       # Data produk, chat, pesanan, kurir (demo)
│   └── lib/
│       ├── users.ts           # Membuat/mencari user dan hash password
│       ├── session.ts         # Membuat dan memeriksa token sesi
│       ├── validation.ts      # Memeriksa input formulir
│       ├── checkout.ts        # Voucher, metode pembayaran, hitung diskon
│       ├── storage.ts         # Baca/tulis localStorage + daftar key-nya
│       └── format.ts          # Format harga (Rp)
├── data/users.json            # Dibuat saat registrasi pertama; data akun demo
├── prisma/schema.prisma       # Rancangan model database (belum berarti database aktif)
└── src/app/globals.css        # Warna, ukuran, jarak, responsive, tema gelap
```

> Cara cepat: **tampilan = `components/` dan `app/`; warna = `globals.css`; data produk demo = `data/mockData.ts`; akun = `lib/users.ts` dan `app/api/auth/`; form toko = `app/seller/page.tsx`.**

## 2. Cara sistem mengetahui siapa user yang login

1. User mengisi username dan password di `LoginForm.tsx`.
2. Form memanggil fungsi `login()` dari `AuthProvider.tsx`.
3. `AuthProvider` mengirim data ke endpoint `/api/auth/login`.
4. `src/app/api/auth/login/route.ts` mencari username di data akun lewat `findByUsername()` dari `src/lib/users.ts`.
5. Server membandingkan password yang dimasukkan dengan hash password yang tersimpan. Password tidak disimpan sebagai teks biasa.
6. Jika cocok, server membuat token sesi dan menyimpannya dalam cookie. Respons server mengirim data user publik, bukan hash password.
7. `AuthProvider` menyimpan user aktif dalam React state bernama `user`.
8. Saat halaman dibuka/di-refresh, `AuthProvider` memanggil `/api/auth/me`. Endpoint ini membaca cookie, memeriksa token, lalu mencari user berdasarkan ID.
9. `RequireAuth.tsx` memeriksa `user`. Jika status sudah selesai diperiksa tetapi `user` kosong, halaman mengarahkan ke `/login`.

**Konsep penting:** username adalah nama untuk mencari akun; `id` adalah identitas unik akun; cookie sesi membuktikan bahwa browser memiliki sesi login. Jangan hanya mengandalkan nama yang ditampilkan di navbar.

## 3. Cara registrasi akun

1. User membuka `/register`.
2. `RegisterForm.tsx` menampilkan input nama, username, password, dan data lain yang diminta.
3. Saat tombol daftar ditekan, form memanggil `register()` di `AuthProvider.tsx`.
4. Fungsi tersebut mengirim data ke `/api/auth/register`.
5. `src/lib/validation.ts` memeriksa apakah input sesuai aturan.
6. `src/lib/users.ts` memeriksa username duplikat. Jika belum dipakai, sistem membuat ID unik dan hash password, kemudian menulis data akun ke `data/users.json`.
7. Server membuat cookie sesi dan mengembalikan data user yang aman ditampilkan.
8. `AuthProvider` mengisi state `user`; UI bisa menampilkan nama user dan halaman yang memerlukan login dapat dibuka.

Untuk presentasi, buka file-file ini berurutan: `RegisterForm.tsx` → `AuthProvider.tsx` → `app/api/auth/register/route.ts` → `lib/users.ts`.

## 4. Cara akun toko menambahkan pakaian

1. User login dan membuka halaman `/seller`.
2. `src/app/seller/page.tsx` memakai `useAuth()` untuk mengetahui user yang aktif dan menyusun tiga komponen dari `src/components/seller/`.
3. Di `NewListingForm.tsx`, `useState()` menyimpan isi form sementara: judul, brand, kategori, ukuran, kondisi, harga, foto, dan deskripsi.
4. Ketika tombol **Posting produk** ditekan, fungsi `handleSubmit()` mencegah form reload dengan `event.preventDefault()`.
5. Fungsi memeriksa judul, deskripsi, dan harga.
6. Jika valid, fungsi membentuk object produk dengan `id`, judul, harga, kategori, foto, deskripsi, nama penjual, dan tanggal, lalu menyerahkannya ke halaman induk lewat props `onPublish`.
7. Halaman induk memanggil `addProduct()` dari hook `useSellerProducts()` (`src/hooks/useSellerProducts.ts`). Hook ini menambahkan produk ke array dan menyimpannya ke browser lewat `writeJSON()` (`src/lib/storage.ts`, pembungkus `localStorage.setItem()`).
8. Hook memperbarui React state, sehingga daftar listing di `SellerListings.tsx` langsung terlihat tanpa memuat ulang halaman.

**Batasan versi demo saat ini:** listing toko disimpan di `localStorage` browser. Data itu belum tersimpan ke database server dan belum otomatis tersinkron dengan katalog utama atau perangkat lain. `localStorage` juga harus dipisahkan per user bila beberapa akun memakai browser yang sama. Jadi jelaskan fitur ini sebagai **simulasi frontend**, bukan marketplace multi-user produksi.

## 5. Cara mengganti foto produk

- Foto bawaan katalog: edit masing-masing data di `src/data/mockData.ts`.
- Simpan foto lokal di `public/products/`, misalnya `public/products/jaket-denim.jpg`.
- Gunakan path `/products/jaket-denim.jpg` di data produk. Path dimulai dari `public`, jadi jangan menulis `/public/products/...`.
- Listing yang dibuat dari halaman toko saat ini menerima URL foto. Untuk mendukung upload file langsung, perlu menambahkan input file dan tempat penyimpanan gambar.

## 6. Cara mengubah warna dan tampilan

- Warna dasar, font, border, kartu, tema gelap: `src/app/globals.css`.
- Susunan navbar, ikon dan menu akun: `src/components/Navbar.tsx`.
- Tampilan kartu produk: `src/components/ProductCard.tsx` dan aturan CSS terkait di `globals.css`.
- Tampilan login: `src/components/LoginForm.tsx` dan CSS terkait.
- Field formulir toko: `src/components/seller/NewListingForm.tsx`.
- Bagian-bagian checkout: `src/components/checkout/`.

Prinsipnya: ubah CSS untuk tampilan visual; ubah TSX jika ingin menambah/menghapus elemen atau mengubah interaksi; ubah file data jika hanya ingin mengganti isi produk.

## 7. Istilah React/TypeScript sederhana

- **Component:** potongan UI yang bisa digunakan ulang, contohnya `ProductCard`.
- **JSX/TSX:** sintaks untuk menulis struktur tampilan bersama logika JavaScript/TypeScript.
- **CSS:** mengatur bagaimana elemen terlihat.
- **State (`useState`):** data sementara yang jika berubah bisa membuat UI diperbarui.
- **Props:** data yang dikirim dari komponen induk ke komponen anak.
- **Event handler:** fungsi yang berjalan karena tindakan user, misalnya `onClick` atau `onSubmit`.
- **API route:** fungsi server yang menerima permintaan dari frontend.
- **Cookie sesi:** data browser yang dipakai server untuk mengenali sesi login.
- **localStorage:** penyimpanan di browser; bukan database server.
- **Hook (custom hook):** fungsi yang namanya diawali `use` dan boleh memakai `useState`/`useEffect`; dipakai untuk membagikan logika yang sama ke beberapa komponen, contohnya `useCartLines()`.
- **Hash password:** bentuk satu arah untuk memverifikasi password tanpa menyimpan password asli.

## 8. Langkah menjalankan

1. Ekstrak ZIP.
2. Buka folder `rewear` di VS Code.
3. Buka Terminal → New Terminal.
4. Jalankan `npm install` (perlu internet saat pertama kali).
5. Jalankan `npm run dev`.
6. Buka `http://localhost:3000`.
7. Daftarkan akun melalui halaman registrasi, lalu uji login dan halaman toko.

## 9. Naskah singkat presentasi

“Reware adalah marketplace pakaian preloved. Frontend dibangun menggunakan Next.js, React, dan TypeScript. Struktur tampilannya dipisah menjadi komponen agar mudah digunakan ulang. CSS terpusat di globals.css supaya warna dan tema mudah diubah. Registrasi mengirim data ke API server, kemudian server memvalidasi input, membuat ID user, dan menyimpan hash password. Saat login berhasil, server membuat cookie sesi. AuthProvider menyimpan status user untuk ditampilkan di antarmuka, sedangkan RequireAuth mengarahkan pengguna yang belum login. Untuk demo penjual, form di halaman seller membuat object produk dan menyimpannya ke localStorage. Penyimpanan listing ini masih simulasi frontend; tahap berikutnya adalah memindahkan produk ke database dan menghubungkannya dengan akun penjual.”
