"use client";

import { CATEGORIES, CONDITIONS, SIZES, type ConditionCode, type Size } from "@/data/mockData";

export interface Filters {
  sizes: Size[];
  conditions: ConditionCode[];
  category: string;
  sort: "" | "price_asc" | "price_desc";
}

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
  onReset: () => void;
}

// Penyaringan berdasarkan ukuran & kondisi (plus kategori dan urutan harga).
export default function FilterBar({ filters, onChange, onReset }: Props) {
  const toggle = <T extends string>(arr: T[], v: T): T[] => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  return (
    <div>
      <div className="filters">
        <b>Ukuran:</b>
        {SIZES.map((s) => (
          <button key={s} className={`chip ${filters.sizes.includes(s) ? "on" : ""}`} onClick={() => onChange({ ...filters, sizes: toggle(filters.sizes, s) })}>
            {s}
          </button>
        ))}
      </div>
      <div className="filters">
        <b>Kondisi:</b>
        {CONDITIONS.map((c) => (
          <button key={c.code} title={c.desc} className={`chip ${filters.conditions.includes(c.code) ? "on" : ""}`} onClick={() => onChange({ ...filters, conditions: toggle(filters.conditions, c.code) })}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="filters">
        <select value={filters.category} onChange={(e) => onChange({ ...filters, category: e.target.value })}>
          <option value="">Semua kategori</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select value={filters.sort} onChange={(e) => onChange({ ...filters, sort: e.target.value as Filters["sort"] })}>
          <option value="">Terbaru</option>
          <option value="price_asc">Harga terendah</option>
          <option value="price_desc">Harga tertinggi</option>
        </select>
        <button className="ghost" onClick={onReset}>Reset</button>
      </div>
    </div>
  );
}
