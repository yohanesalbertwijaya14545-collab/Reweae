import { COURIERS } from "@/data/mockData";
import { rp } from "@/lib/format";

interface Props {
  selected: string; // kode kurir yang dipilih
  onSelect: (code: string) => void;
}

// Langkah 2 checkout: pilih kurir pengiriman.
export default function CourierSection({ selected, onSelect }: Props) {
  return (
    <section className="card pad stack">
      <h2>02 · Pengiriman</h2>
      <div className="choice-list">
        {COURIERS.map((courier) => (
          <label className={`choice-option ${selected === courier.code ? "selected" : ""}`} key={courier.code}>
            <input type="radio" name="courier" checked={selected === courier.code} onChange={() => onSelect(courier.code)} />
            <span><b>{courier.name}</b><small>{courier.eta}</small></span>
            <b>{rp(courier.cost)}</b>
          </label>
        ))}
      </div>
    </section>
  );
}
