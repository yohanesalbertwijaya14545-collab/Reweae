import { VOUCHERS } from "@/lib/checkout";

interface Props {
  selected: string; // kode voucher, "" = tanpa voucher
  onSelect: (code: string) => void;
}

// Langkah 3 checkout: pilih voucher (demo).
export default function VoucherSection({ selected, onSelect }: Props) {
  return (
    <section className="card pad stack">
      <h2>03 · Voucher</h2>
      <label htmlFor="voucher">Pilih voucher</label>
      <select id="voucher" value={selected} onChange={(e) => onSelect(e.target.value)}>
        <option value="">Tanpa voucher</option>
        {VOUCHERS.map((voucher) => (
          <option key={voucher.code} value={voucher.code}>{voucher.code} — {voucher.label}</option>
        ))}
      </select>
      <p className="muted small">Voucher demo untuk simulasi tampilan.</p>
    </section>
  );
}
