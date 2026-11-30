// Aturan checkout versi demo: voucher dan metode pembayaran.

export type Voucher =
  | { code: string; label: string; type: "percent"; percent: number; maxDiscount: number }
  | { code: string; label: string; type: "nominal"; amount: number };

export const VOUCHERS: Voucher[] = [
  { code: "HEMAT10", label: "Diskon 10% · maks. Rp20.000", type: "percent", percent: 0.1, maxDiscount: 20000 },
  { code: "THRIFT15", label: "Potongan Rp15.000", type: "nominal", amount: 15000 },
];

export const PAYMENT_METHODS = ["QRIS", "Transfer Bank", "GoPay", "DANA"];

// Besar potongan (Rp) untuk voucher yang dipilih. Tanpa voucher = 0.
export function calculateDiscount(voucherCode: string, subtotal: number): number {
  const voucher = VOUCHERS.find((v) => v.code === voucherCode);
  if (!voucher) return 0;
  if (voucher.type === "percent") return Math.min(Math.round(subtotal * voucher.percent), voucher.maxDiscount);
  return voucher.amount;
}
