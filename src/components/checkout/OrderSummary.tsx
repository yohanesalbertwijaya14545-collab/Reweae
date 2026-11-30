import { rp } from "@/lib/format";
import type { CartLine } from "@/hooks/useCartLines";

interface Props {
  lines: CartLine[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  error: string; // pesan kesalahan di atas tombol (kosong = tidak tampil)
  onPay: () => void;
}

// Panel ringkasan di sisi kanan checkout: daftar barang, rincian biaya, dan tombol "Buat pesanan".
export default function OrderSummary({ lines, subtotal, shipping, discount, total, error, onPay }: Props) {
  return (
    <aside className="card pad stack order-summary">
      <p className="eyebrow">ORDER SUMMARY</p>
      <h2>Pesanan kamu</h2>

      {lines.map(({ product, price }) => (
        <div className="checkout-product" key={product.id}>
          <img src={product.photos[0]} alt={product.title} />
          <div>
            <b>{product.title}</b>
            <small>{product.brand || "Unbranded"} · {product.size}</small>
            <b>{rp(price)}</b>
          </div>
        </div>
      ))}

      <div className="summary-line"><span>Subtotal</span><b>{rp(subtotal)}</b></div>
      <div className="summary-line"><span>Pengiriman</span><b>{rp(shipping)}</b></div>
      <div className="summary-line"><span>Diskon</span><b>−{rp(discount)}</b></div>
      <div className="summary-line grand-total"><span>Total pembayaran</span><b>{rp(total)}</b></div>

      {error && <p className="err">{error}</p>}
      <button type="button" className="checkout-btn" onClick={onPay}>Buat pesanan · {rp(total)}</button>
      <p className="muted small">Dengan melanjutkan, kamu menyetujui ketentuan belanja Reware.</p>
    </aside>
  );
}
