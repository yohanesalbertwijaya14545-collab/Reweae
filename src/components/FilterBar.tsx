"use client";

import { CATEGORIES, CONDITIONS, SIZES, type ConditionCode, type Size } from "@/data/mockData";

export interface Filters {
  sizes: Size[];
  conditions: ConditionCode[];
  category: string; // "" = semua kategori
  sort: "" | "price_asc" | "price_desc"; // "" = terbaru
}

interface Props {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onReset: () => void;
}

// Menambah item ke daftar kalau belum ada, atau membuangnya kalau sudah ada.
function toggleItem<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

// Penyaringan berdasarkan ukuran & kondisi (plus kategori dan urutan harga).
// Komponen ini tidak menyimpan state sendiri: filter dimiliki CatalogView, FilterBar hanya melaporkan perubahan lewat onChange.
export default function FilterBar({ filters, onChange, onReset }: Props) {
  return (
    <div>
      <div className="filters">
        <b>Ukuran:</b>
        {SIZES.map((size) => (
          <button
            key={size}
            className={`chip ${filters.sizes.includes(size) ? "on" : ""}`}
            onClick={() => onChange({ ...filters, sizes: toggleItem(filters.sizes, size) })}
          >
            {size}
          </button>
        ))}
      </div>

      <div className="filters">
        <b>Kondisi:</b>
        {CONDITIONS.map((condition) => (
          <button
            key={condition.code}
            title={condition.desc}
            className={`chip ${filters.conditions.includes(condition.code) ? "on" : ""}`}
            onClick={() => onChange({ ...filters, conditions: toggleItem(filters.conditions, condition.code) })}
          >
            {condition.label}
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
