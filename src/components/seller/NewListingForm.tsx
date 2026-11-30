import { useState, type FormEvent } from "react";
import { CATEGORIES, CONDITIONS, SELLER_ID_PREFIX, SIZES, type Category, type ConditionCode, type Product, type Size } from "@/data/mockData";

const DEFAULT_PHOTO = "https://picsum.photos/seed/rewear-new/600/800";

interface Props {
  sellerName: string; // nama toko yang tercatat di produk
  notice: string; // pesan di bawah tombol (kosong = tidak tampil)
  onNotice: (message: string) => void;
  onPublish: (product: Product) => void;
}

// Formulir "Posting pakaian". Isi form disimpan sebagai state (satu useState per kolom),
// lalu saat disubmit dibentuk menjadi satu object Product dan diserahkan ke halaman induk lewat onPublish.
export default function NewListingForm({ sellerName, notice, onNotice, onPublish }: Props) {
  const [title, setTitle] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState<Category>("Atasan");
  const [size, setSize] = useState<Size>("M");
  const [condition, setCondition] = useState<ConditionCode>("GOOD_80");
  const [price, setPrice] = useState("");
  const [photo, setPhoto] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // cegah halaman reload
    const numericPrice = Number(price);
    if (!title.trim() || !description.trim() || !Number.isFinite(numericPrice) || numericPrice <= 0) {
      return onNotice("Lengkapi judul, deskripsi, dan harga yang valid.");
    }

    onPublish({
      id: `${SELLER_ID_PREFIX}${Date.now()}`,
      title: title.trim(),
      brand: brand.trim(),
      category,
      size,
      condition,
      price: numericPrice,
      photos: [photo.trim() || DEFAULT_PHOTO],
      defectPhotos: [],
      description: description.trim(),
      seller: sellerName,
      createdAt: new Date().toISOString(),
    });

    // Kosongkan kolom teks (kategori, ukuran, dan kondisi sengaja dibiarkan).
    setTitle("");
    setBrand("");
    setPrice("");
    setPhoto("");
    setDescription("");
  };

  return (
    <form className="card pad stack" onSubmit={handleSubmit}>
      <p className="eyebrow">02 / LISTING BARU</p>
      <h2>Posting pakaian</h2>

      <label htmlFor="product-title">Judul postingan *</label>
      <input id="product-title" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Contoh: Vintage denim jacket" />

      <div className="form-two">
        <div>
          <label htmlFor="brand">Brand</label>
          <input id="brand" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Mis. Uniqlo" />
        </div>
        <div>
          <label htmlFor="price">Harga (Rp) *</label>
          <input id="price" required type="number" min="1" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="85000" />
        </div>
      </div>

      <div className="form-two">
        <div>
          <label htmlFor="category">Kategori *</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value as Category)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="size">Ukuran *</label>
          <select id="size" value={size} onChange={(e) => setSize(e.target.value as Size)}>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <label htmlFor="condition">Kondisi pakaian</label>
      <select id="condition" value={condition} onChange={(e) => setCondition(e.target.value as ConditionCode)}>
        {CONDITIONS.map((c) => <option key={c.code} value={c.code}>{c.label} — {c.desc}</option>)}
      </select>

      <label htmlFor="photo">URL foto produk</label>
      <input id="photo" type="url" value={photo} onChange={(e) => setPhoto(e.target.value)} placeholder="https://... (opsional untuk demo)" />

      <label htmlFor="description">Deskripsi pakaian *</label>
      <textarea id="description" required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Ceritakan bahan, ukuran detail, kondisi, dan kekurangan barang..." />

      <button className="checkout-btn" type="submit">Posting produk ↗</button>
      {notice && <p className="ok" role="status">{notice}</p>}
    </form>
  );
}
