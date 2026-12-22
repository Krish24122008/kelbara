"use client";
import Link from "next/link";
import { useState } from "react";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useStore } from "@/store/useStore";
import { calculateTotals } from "@/lib/pricing";

export default function CartPage() {
  const { cart, updateQty, removeFromCart, coupon, setCoupon, pushToast } = useStore();
  const [code, setCode] = useState(coupon || "");
  const totals = calculateTotals(cart, { coupon, paymentMode: "prepaid" });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-serif text-3xl uppercase tracking-[0.14em] mb-8">Shopping Bag</h1>
      {cart.length === 0 ? (
        <div className="border border-[#EAE6DF] p-16 text-center space-y-4">
          <p className="text-sm text-[#6B6B6B]">Your Kelbara bag is currently empty.</p>
          <Link href="/shop" className="inline-block bg-black text-white px-8 py-3 text-xs uppercase tracking-[0.14em]">
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div key={`${item.productId}-${item.shade.name}`} className="border border-[#EAE6DF] p-4 flex gap-4">
                <img src={item.image} alt={item.name} className="w-20 h-24 object-cover" />
                <div className="flex-1">
                  <Link href={`/product/${item.slug}`} className="text-sm font-medium hover:text-[#C9A97E]">{item.name}</Link>
                  <p className="text-xs text-[#6B6B6B] mt-1">Shade: {item.shade.name}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-[#EAE6DF]">
                      <button onClick={() => updateQty(item.productId, item.shade.name, -1)} className="p-2"><Minus className="w-3 h-3" /></button>
                      <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQty(item.productId, item.shade.name, 1)} className="p-2"><Plus className="w-3 h-3" /></button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-sm">₹{item.price * item.quantity}</span>
                      <button onClick={() => removeFromCart(item.productId, item.shade.name)} className="text-[#999] hover:text-[#D32F2F]"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-4 border border-[#EAE6DF] bg-[#FAF8F5] p-6 space-y-4 h-fit">
            <h2 className="font-serif text-lg uppercase tracking-[0.12em]">Order Summary</h2>
            <div className="flex gap-2">
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="KELBARA5 / KELBARA10 / FIRST100" className="border border-[#EAE6DF] bg-white px-3 py-2 text-xs flex-1" />
              <button
                onClick={() => {
                  const up = code.trim().toUpperCase();
                  if (["KELBARA5", "KELBARA10", "FIRST100"].includes(up)) {
                    setCoupon(up);
                    pushToast(`Coupon ${up} applied`, "success");
                  } else {
                    pushToast("Invalid coupon code", "error");
                  }
                }}
                className="bg-black text-white px-4 text-xs uppercase tracking-wider"
              >
                Apply
              </button>
            </div>
            <div className="space-y-2 text-xs border-t border-[#EAE6DF] pt-4">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{totals.subtotal}</span></div>
              {totals.autoDiscount > 0 && <div className="flex justify-between text-[#2E7D32]"><span>10% Auto Discount</span><span>-₹{totals.autoDiscount}</span></div>}
              {totals.couponDiscount > 0 && <div className="flex justify-between text-[#2E7D32]"><span>Coupon ({coupon})</span><span>-₹{totals.couponDiscount}</span></div>}
              <div className="flex justify-between text-[#2E7D32]"><span>5% Prepaid Discount</span><span>-₹{totals.prepaidDiscount}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{totals.shippingFee === 0 ? "FREE" : `₹${totals.shippingFee}`}</span></div>
              <div className="flex justify-between font-bold text-base border-t border-[#EAE6DF] pt-3"><span>Total</span><span>₹{totals.total}</span></div>
            </div>
            <Link href="/checkout" className="block text-center bg-black text-white py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#C9A97E] hover:text-black transition">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
