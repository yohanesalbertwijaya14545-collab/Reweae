import { PAYMENT_METHODS } from "@/lib/checkout";

interface Props {
  selected: string;
  onSelect: (method: string) => void;
}

// Langkah 4 checkout: pilih metode pembayaran.
export default function PaymentSection({ selected, onSelect }: Props) {
  return (
    <section className="card pad stack">
      <h2>04 · Metode pembayaran</h2>
      <div className="payment-methods">
        {PAYMENT_METHODS.map((method) => (
          <button type="button" key={method} onClick={() => onSelect(method)} className={`payment-option ${selected === method ? "selected" : ""}`}>
            {method}
          </button>
        ))}
      </div>
    </section>
  );
}
