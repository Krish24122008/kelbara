"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/store/useStore";
import { calculateTotals } from "@/lib/pricing";

export default function CheckoutAddressPage() {
  const router = useRouter();
  const { cart, addresses, selectedAddressId, selectAddress, addAddress, deliverySpeed, setDeliverySpeed, coupon } = useStore();
  const [form, setForm] = useState({ name: "", mobile: "", pincode: "", city: "Patna", state: "Bihar", line1: "", type: "Home" as "Home" | "Work" });

  const totals = calculateTotals(cart, { coupon, deliverySpeed, paymentMode: "prepaid" });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-center gap-6 text-[11px] uppercase tracking-[0.16em] mb-8">
        <span className="font-bold border-b-2 border-black pb-1">1. Address</span>
        <span className="text-[#999]">2. Payment</span>
        <span className="text-[#999]">3. Confirmation</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <h1 className="font-serif text-2xl uppercase tracking-[0.12em]">Delivery Address</h1>
          <div className="space-y-3">
            {addresses.map((a) => (
              <label key={a.id} className={`block border p-4 cursor-pointer ${selectedAddressId === a.id ? "border-black bg-[#FAF8F5]" : "border-[#EAE6DF]"}`}>
                <div className="flex items-center gap-2 font-semibold text-sm">
                  <input type="radio" checked={selectedAddressId === a.id} onChange={() => selectAddress(a.id)} className="accent-black" />
                  {a.name} <span className="text-[10px] border border-[#EAE6DF] px-2 py-0.5 uppercase">{a.type}</span>
                </div>
                <p className="text-xs text-[#555] mt-1 pl-6">{a.line1}, {a.city}, {a.state} - {a.pincode} • {a.mobile}</p>
              </label>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              addAddress({ ...form, id: `addr-${Date.now()}` });
              setForm({ name: "", mobile: "", pincode: "", city: "Patna", state: "Bihar", line1: "", type: "Home" });
            }}
            className="border border-[#EAE6DF] p-5 space-y-3"
          >
            <h2 className="text-xs font-bold uppercase tracking-[0.14em]">Add New Address</h2>
            <div className="grid grid-cols-2 gap-3">
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full Name" className="border border-[#EAE6DF] px-3 py-2 text-xs" />
              <input required value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} placeholder="Mobile" className="border border-[#EAE6DF] px-3 py-2 text-xs" />
              <input required value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} placeholder="Pincode" className="border border-[#EAE6DF] px-3 py-2 text-xs" />
              <input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="City" className="border border-[#EAE6DF] px-3 py-2 text-xs" />
            </div>
            <input required value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} placeholder="Street address / House No." className="w-full border border-[#EAE6DF] px-3 py-2 text-xs" />
            <button className="border border-black px-5 py-2 text-xs uppercase tracking-wider hover:bg-black hover:text-white transition">Save Address</button>
          </form>

          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em]">Delivery Speed</h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <button onClick={() => setDeliverySpeed("standard")} className={`border p-3 text-left ${deliverySpeed === "standard" ? "border-black bg-[#FAF8F5]" : "border-[#EAE6DF]"}`}>
                <strong>Standard Delivery</strong><p className="text-[#6B6B6B]">Free above ₹599 (3-5 days)</p>
              </button>
              <button onClick={() => setDeliverySpeed("express")} className={`border p-3 text-left ${deliverySpeed === "express" ? "border-black bg-[#FAF8F5]" : "border-[#EAE6DF]"}`}>
                <strong>Express Delivery (₹99)</strong><p className="text-[#6B6B6B]">Priority 1-2 business days</p>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 border border-[#EAE6DF] bg-[#FAF8F5] p-6 space-y-4 h-fit text-xs">
          <h2 className="font-serif text-lg uppercase tracking-[0.12em]">Order Summary ({cart.length})</h2>
          <div className="flex justify-between"><span>Subtotal</span><span>₹{totals.subtotal}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>{totals.shippingFee === 0 ? "FREE" : `₹${totals.shippingFee}`}</span></div>
          <div className="flex justify-between text-[#2E7D32]"><span>Prepaid 5% Savings</span><span>-₹{totals.prepaidDiscount}</span></div>
          <div className="flex justify-between font-bold text-base border-t border-[#EAE6DF] pt-3"><span>Payable</span><span>₹{totals.total}</span></div>
          <button
            onClick={() => router.push("/checkout/payment")}
            className="w-full bg-black text-white py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#C9A97E] hover:text-black transition"
          >
            Continue to Payment →
          </button>
        </div>
      </div>
    </div>
  );
}
