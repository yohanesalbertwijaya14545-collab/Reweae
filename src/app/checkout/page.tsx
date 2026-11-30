"use client";

import Link from "next/link";
import { useState } from "react";
import { COURIERS } from "@/data/mockData";
import { calculateDiscount } from "@/lib/checkout";
import { rp } from "@/lib/format";
import { useAuth } from "@/components/AuthProvider";
import { useCart } from "@/components/CartProvider";
import { useCartLines } from "@/hooks/useCartLines";
import AddressSection from "@/components/checkout/AddressSection";
import CourierSection from "@/components/checkout/CourierSection";
import VoucherSection from "@/components/checkout/VoucherSection";
import PaymentSection from "@/components/checkout/PaymentSection";
import OrderSummary from "@/components/checkout/OrderSummary";

// Halaman checkout (simulasi): pilih alamat, kurir, voucher, dan pembayaran, lalu "buat pesanan".
// Semua pilihan disimpan sebagai state di sini; tiap bagian layar adalah komponen kecil yang menerima props.
export default function CheckoutPage() {
  const { clear } = useCart();
  const { user } = useAuth();
  const { lines, subtotal } = useCartLines();

  const [addresses, setAddresses] = useState<string[]>(user?.address ? [user.address] : []);
  const [address, setAddress] = useState(user?.address ?? "");
  const [courierCode, setCourierCode] = useState(COURIERS[0].code);
  const [voucherCode, setVoucherCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("QRIS");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState(""); // terisi = pesanan sudah dibuat

  // Hitung biaya
  const shipping = COURIERS.find((c) => c.code === courierCode)?.cost ?? 0;
  const discount = calculateDiscount(voucherCode, subtotal);
  const total = Math.max(0, subtotal + shipping - discount);

  const addAddress = (newAddress: string) => {
    setAddresses((current) => (current.includes(newAddress) ? current : [...current, newAddress]));
    setAddress(newAddress);
  };

  const pay = () => {
    if (!address.trim()) return setError("Pilih atau tambahkan alamat pengiriman terlebih dahulu.");
    setSuccessMessage(`Pesanan demo berhasil dibuat dengan metode ${paymentMethod}. Total ${rp(total)}. Pembayaran ini masih simulasi frontend.`);
    clear(); // kosongkan keranjang
  };

  // Tampilan 1: pesanan berhasil dibuat
  if (successMessage) {
    return (
      <section className="card pad success-panel">
        <p className="eyebrow">ORDER CREATED</p>
        <div className="success-mark">✓</div>
        <h1>Terima kasih!</h1>
        <p>{successMessage}</p>
        <p className="muted">Untuk pembayaran nyata, aplikasi perlu dihubungkan ke payment gateway.</p>
        <Link className="btn" href="/orders">Lihat pesanan</Link>
      </section>
    );
  }

  // Tampilan 2: keranjang kosong
  if (lines.length === 0) {
    return (
      <section className="card pad center">
        <h2>Belum ada barang untuk checkout</h2>
        <p className="muted">Tambahkan barang ke keranjang terlebih dahulu.</p>
        <Link href="/catalog" className="btn">Cari pakaian</Link>
      </section>
    );
  }

  // Tampilan 3: formulir checkout
  return (
    <div className="checkout-layout">
      <section className="stack">
        <div className="section-heading">
          <p className="eyebrow">STEP 01</p>
          <h1>Checkout</h1>
          <p className="muted">Pastikan detail pesananmu sudah benar.</p>
        </div>
        <AddressSection addresses={addresses} selected={address} primaryAddress={user?.address} onSelect={setAddress} onAdd={addAddress} />
        <CourierSection selected={courierCode} onSelect={setCourierCode} />
        <VoucherSection selected={voucherCode} onSelect={setVoucherCode} />
        <PaymentSection selected={paymentMethod} onSelect={setPaymentMethod} />
      </section>

      <OrderSummary lines={lines} subtotal={subtotal} shipping={shipping} discount={discount} total={total} error={error} onPay={pay} />
    </div>
  );
}
