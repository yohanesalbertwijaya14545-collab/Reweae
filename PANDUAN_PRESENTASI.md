# Panduan Presentasi Frontend Reware

## 1. Gambaran aplikasi

Reware adalah konsep marketplace pakaian preloved. Pengguna dapat mencari pakaian, melihat detail barang, memasukkan barang ke keranjang, melakukan simulasi checkout, dan membuat listing sebagai penjual. UI menggunakan hitam-putih agar terlihat minimalis; foto produk menjadi elemen visual utama.

## 2. Teknologi yang digunakan

- **Next.js**: framework React untuk membuat halaman dan routing berdasarkan folder `src/app`.
- **React**: membangun UI dari komponen yang dapat digunakan berulang.
- **TypeScript / TSX**: JavaScript dengan tipe data; TSX memungkinkan kita menulis markup UI di dalam file TypeScript.
- **CSS**: mengatur warna, jarak, layout, responsivitas, dan efek hover.
- **localStorage**: penyimpanan sederhana di browser untuk demo listing toko. Data ini tidak sama dengan database server dan hanya tersedia di browser/perangkat yang menyimpannya.
- **Auth API yang sudah ada**: login/registrasi memanggil endpoint `/api/auth/...` yang tersedia di project.

## 3. Alur aplikasi

1. Pengunjung membuka website.
2. `AppShell.tsx` memeriksa status login. Jika belum login, pengguna diarahkan ke `/login`. Halaman `/register` juga dapat dibuka untuk membuat akun.
3. Setelah login, pengguna masuk ke beranda dan dapat membuka katalog.
4. Produk yang sudah tersedia membuka halaman detail. Listing baru yang dibuat lewat menu **Toko Saya** muncul di katalog dan dapat langsung ditambahkan ke keranjang.
5. Keranjang merangkum barang. Tombol lanjut membawa pengguna ke `/checkout`.
6. Checkout menyediakan alamat, kurir, voucher, dan pilihan metode pembayaran. Tombol pembayaran hanya simulasi frontend, bukan transaksi sungguhan.

## 4. File penting dan penjelasannya

### `src/app/layout.tsx`
Layout paling luar untuk seluruh aplikasi. File ini memasang CSS global dan provider autentikasi serta keranjang. Provider adalah pembungkus yang memungkinkan komponen di dalamnya mengakses data login dan keranjang.

### `src/components/AppShell.tsx`
Gerbang halaman. `usePathname()` membaca URL yang sedang dibuka, `useAuth()` membaca status akun, dan `useEffect()` menjalankan pengecekan setelah render. Halaman login dan register dikecualikan; halaman lain meminta pengguna login. Ini pengaturan akses sisi frontend, jadi endpoint backend tetap harus memvalidasi sesi sendiri.

### `src/components/Navbar.tsx` dan `ProfileMenu.tsx`
Navigasi utama. `Link` berpindah halaman tanpa memuat ulang seluruh website. `useCart()` membaca isi keranjang dan menampilkan ikon keranjang dengan badge jumlah barang. `useState()` menyimpan teks pencarian sementara sebelum pengguna menekan Enter. Menu sapaan nama (dropdown profil, pengaturan, keluar) dipisah ke `ProfileMenu.tsx`.

### `src/app/page.tsx`
Beranda. Mengambil produk dari data contoh, memilih delapan produk terbaru, lalu menampilkannya menggunakan `ProductCard`. `map()` mengubah setiap produk menjadi elemen UI. Tombol kategori mengarahkan pengguna ke katalog dengan parameter URL.

### `src/data/mockData.ts`
Tempat data contoh dan tipe data produk. `Product` adalah bentuk data satu produk: ID, judul, brand, harga, kategori, ukuran, kondisi, foto, deskripsi, penjual, dan waktu dibuat. `products` adalah daftar contoh; nantinya bisa diganti dengan data dari database/API. File ini juga memuat data chat, pesanan, dan kurir, serta fungsi bantu kecil seperti `getProduct()` dan `sortByNewest()`.

### `src/components/ProductCard.tsx`
Komponen kartu produk yang dipakai berulang di katalog dan beranda. `product` adalah **props**, yaitu data yang dikirim dari komponen induk. Kartu menampilkan foto, brand/penjual, judul, harga, ukuran, dan kondisi. Listing buatan penjual memiliki tombol tambah ke keranjang.

### `src/components/CatalogView.tsx`
Menampilkan daftar produk dan filter. `useSearchParams()` membaca pencarian/kategori dari URL. `useState()` menyimpan filter, hook `useSellerProducts()` (di `src/hooks/`) membaca listing demo dari `localStorage`, dan `useMemo()` menghitung daftar produk yang cocok. Logika menyaring dan mengurutkan ditulis sebagai fungsi `filterProducts()` dan `sortProducts()` di atas komponen agar terpisah dari tampilan.

### `src/components/AuthProvider.tsx`
Menyediakan status pengguna ke banyak komponen melalui React Context. `user` menyimpan data pengguna yang sedang login, `ready` menandakan pemeriksaan sesi selesai, sedangkan `login`, `register`, dan `logout` memanggil API autentikasi.

### `src/components/CartProvider.tsx`
Menyimpan isi keranjang dalam state React dan `localStorage`. `add()` menambahkan produk; jika produk sudah ada, harganya diperbarui. `remove()` menghapus satu produk, sedangkan `clear()` mengosongkan keranjang. Karena ini demo, data keranjang belum dikelola server.

### `src/app/cart/page.tsx` dan `src/hooks/useCartLines.ts`
Hook `useCartLines()` menggabungkan item keranjang dengan data produk dan menghitung subtotal dengan `reduce()` (mengakumulasi harga setiap barang menjadi satu total). Halaman keranjang dan checkout sama-sama memakainya, lalu halaman keranjang menampilkan daftar dan tautan ke checkout.

### `src/app/checkout/page.tsx`
Halaman akhir belanja. State React menyimpan alamat yang dipilih, kurir, voucher, dan metode pembayaran. `find()` mencari kurir yang dipilih, `calculateDiscount()` (di `src/lib/checkout.ts`) menghitung diskon voucher, kemudian total dihitung dari subtotal + ongkir − diskon. Tiap bagian layar adalah komponen kecil di `src/components/checkout/` (`AddressSection`, `CourierSection`, `VoucherSection`, `PaymentSection`, `OrderSummary`) yang menerima data lewat props. Tombol membuat pesanan demo dan mengosongkan keranjang. Integrasi payment gateway dan pembuatan order di database belum dilakukan.

### `src/app/seller/page.tsx`
Halaman toko. Halaman ini menyusun tiga komponen di `src/components/seller/`: `StoreNameForm` (nama toko), `NewListingForm` (posting produk), dan `SellerListings` (daftar produk). Saat form posting dikirim, `handleSubmit()` di `NewListingForm` memvalidasi input dan membuat objek produk, lalu halaman induk menyimpannya ke `localStorage` lewat `addProduct()` dari hook `useSellerProducts()`. `FormEvent` adalah tipe event pengiriman form. `preventDefault()` mencegah browser melakukan reload saat form dikirim.

### `src/app/globals.css`
Gaya global aplikasi. Variabel CSS seperti `--bg`, `--ink`, dan `--line` mengatur warna utama. Media query `@media` mengubah susunan layout untuk layar lebih kecil agar halaman tetap nyaman dibuka di ponsel.

## 5. Konsep programming yang bisa dijelaskan saat presentasi

- **Component**: bagian UI mandiri, misalnya `Navbar` atau `ProductCard`.
- **Props**: data yang diterima komponen dari induknya; contoh `product` pada `ProductCard`.
- **State (`useState`)**: data yang dapat berubah saat pengguna berinteraksi, seperti pilihan voucher atau isi form.
- **Effect (`useEffect`)**: menjalankan pekerjaan setelah render, misalnya membaca `localStorage`.
- **Context**: cara membagikan data seperti akun dan keranjang ke banyak komponen tanpa meneruskan props satu per satu.
- **Event handler**: fungsi yang berjalan ketika ada aksi, seperti `onClick` dan `onSubmit`.
- **Conditional rendering**: menampilkan UI berdasarkan kondisi, misalnya menampilkan pesan keranjang kosong saat tidak ada item.
- **Array methods**: `map()` membuat daftar UI, `filter()` menyaring data, `find()` mencari satu data, dan `reduce()` menghitung total.
- **TypeScript type**: definisi struktur data untuk membantu menangkap kesalahan saat coding.

## 6. Batasan prototype yang perlu disebutkan dengan jujur

- Voucher, ongkir, dan metode pembayaran merupakan simulasi.
- Belum ada integrasi payment gateway.
- Listing toko disimpan di `localStorage`, bukan database. Produk baru tidak otomatis tersedia di perangkat pengguna lain.
- Foto produk menerima URL gambar; belum ada upload file ke server.
- Akses halaman dijaga di frontend, tetapi keamanan sebenarnya harus tetap ditegakkan oleh backend/API.

## 7. Contoh naskah presentasi singkat

“Frontend Reware saya buat menggunakan Next.js, React, dan TypeScript. Saya memecah UI menjadi beberapa komponen agar kodenya mudah dirawat dan digunakan kembali. Desainnya menggunakan warna hitam-putih dengan foto produk sebagai fokus utama. Pengguna harus login sebelum membuka halaman utama. Setelah itu pengguna bisa mencari produk, memasukkan barang ke keranjang, memilih alamat, kurir, voucher, dan metode pembayaran di halaman checkout. Saya juga menambahkan fitur toko agar pengguna dapat membuat nama toko dan memposting pakaian bekas. Untuk versi demo, data listing disimpan di localStorage dan pembayaran masih berupa simulasi. Agar siap digunakan sungguhan, langkah berikutnya adalah menghubungkan produk dan pesanan ke database serta mengintegrasikan payment gateway.”

## Mengubah tampilan tanpa bingung dengan TSX

Project ini tetap menggunakan React/Next.js, tetapi struktur styling dibuat supaya perubahan tampilan sehari-hari bisa dilakukan di CSS, mirip workflow HTML + CSS:

- `src/app/globals.css`: pusat warna, ukuran, jarak, border, tampilan navbar, kartu produk, tombol, dan mode gelap. Ubah variabel warna di blok `:root` yang berada di bagian paling bawah file.
- `src/components/Navbar.tsx`: struktur navbar—logo, kategori, pencarian, menu navigasi, dan ikon keranjang. Sapaan pengguna, dropdown profil, pengaturan, dan tombol keluar ada di `src/components/ProfileMenu.tsx`.
- `src/app/profile/page.tsx`: halaman untuk mengubah nama lengkap, nomor telepon, dan alamat.
- `src/components/AuthProvider.tsx`: menyediakan data pengguna yang sedang login ke komponen lain dan mengirim perubahan profil ke API.
- `src/app/api/auth/profile/route.ts`: memvalidasi dan menyimpan perubahan profil di server.
- `src/lib/users.ts`: fungsi baca/tulis data akun. Pada project demo ini data disimpan ke file JSON lokal; ini bukan penyimpanan yang cocok untuk deployment serverless/produksi.

### Mengubah warna utama

Buka `src/app/globals.css`, cari blok `:root` di bagian paling bawah. Misalnya:

```css
:root {
  --bg: #f7f7f5;       /* warna latar halaman */
  --card: #ffffff;     /* warna kartu */
  --ink: #111111;      /* warna teks utama */
  --muted: #777777;    /* teks sekunder */
  --line: #e6e6e3;     /* garis dan border */
  --brand: #111111;    /* warna utama tombol */
}
```

Ganti kode warna pada bagian ini, lalu simpan. Komponen yang menggunakan variabel tersebut akan ikut berubah. Untuk menata navbar saja, cari bagian `NAVBAR` pada CSS dan ubah `.navbar-inner`, `.nav-links`, `.profile-trigger`, atau `.profile-dropdown`.

### Menu profil dan tema

Klik sapaan nama di navbar untuk membuka menu. **Profil saya** membuka `/profile`, tempat pengguna dapat mengubah nama lengkap, nomor telepon, dan alamat. **Pengaturan aplikasi** membuka pengaturan tema. Pilihan tema terang/gelap (hook `useTheme()` di `src/hooks/useTheme.ts`) disimpan di `localStorage` browser dengan key `reware-theme`, sehingga tetap terpilih pada kunjungan berikutnya di browser yang sama. Tombol **Keluar dari akun** menjalankan fungsi logout.

### Konsep React yang perlu diingat

- TSX mengatur struktur elemen dan perilaku interaktif; CSS mengatur penampilannya.
- `useState` menyimpan status seperti apakah dropdown terbuka dan apakah mode gelap aktif.
- `onClick` menjalankan fungsi saat tombol diklik.
- `useEffect` membaca tema tersimpan (di `useTheme.ts`) dan menutup dropdown ketika pengguna mengklik di luar menu (di `ProfileMenu.tsx`).
- `useAuth()` memberi komponen akses ke akun yang sedang login.
- `PATCH /api/auth/profile` mengirim data profil ke server, server memvalidasi data, lalu mengembalikan data pengguna yang diperbarui.
