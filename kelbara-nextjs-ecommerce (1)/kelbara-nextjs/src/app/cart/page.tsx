"use client";
import Link from "next/link";
import { useState } from "react";
import { Plus, Minus, Trash2, Loader2, Tag, X } from "lucide-react";
import { useStore } from "@/store/useStore";
import { calculateTotals } from "@/lib/pricing";

export default function CartPage() {
  const { cart, updateQty, removeFromCart, coupon, appliedCoupon, setAppliedCoupon, pushToast } = useStore();
  const [code, setCode] = useState(appliedCoupon?.code || coupon || "");
  const [validating, setValidating] = useState(false);

  const totals = calculateTotals(cart, { coupon, appliedCoupon, paymentMode: "prepaid" });

  const handleApplyCoupon = async () => {
    const clean = code.trim().toUpperCase();
    if (!clean) return;
    setValidating(true);
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: clean, subtotal: totals.subtotal }),
      });
      const data = await res.json();
      if (data.valid && data.coupon) {
        setAppliedCoupon(data.coupon);
        pushToast(
          data.coupon.value >= 100 && data.coupon.type === "percent"
            ? `${data.coupon.code} applied — 100% OFF Free PR Gift!`
            : `Coupon ${data.coupon.code} applied!`,
          "success"
        );
      } else {
        pushToast(data.message || "Invalid coupon code", "error");
      }
    } catch {
      pushToast("Could not validate coupon right now", "error");
    } finally {
      setValidating(false);
    }
  };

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
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="Influencer / Coupon Code"
                className="border border-[#EAE6DF] bg-white px-3 py-2 text-xs flex-1 uppercase"
              />
              <button
                onClick={handleApplyCoupon}
                disabled={validating}
                className="bg-black text-white px-4 text-xs uppercase tracking-wider flex items-center gap-1 disabled:opacity-60"
              >
                {validating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Apply"}
              </button>
            </div>
            {appliedCoupon && (
              <div className="flex items-center justify-between text-[11px] bg-white border border-[#C9A97E] px-3 py-2">
                <span className="flex items-center gap-1.5 font-medium text-[#2E7D32]">
                  <Tag className="w-3.5 h-3.5" />
                  {appliedCoupon.code} ({appliedCoupon.influencer})
                </span>
                <button onClick={() => { setAppliedCoupon(null); setCode(""); }}><X className="w-3.5 h-3.5 text-[#666]" /></button>
              </div>
            )}
            <div className="space-y-2 text-xs border-t border-[#EAE6DF] pt-4">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{totals.subtotal}</span></div>
              {totals.couponDiscount > 0 && (
                <div className="flex justify-between text-[#2E7D32]">
                  <span>Coupon ({appliedCoupon?.code || coupon})</span>
                  <span>-₹{totals.couponDiscount}</span>
                </div>
              )}
              {totals.autoDiscount > 0 && <div className="flex justify-between text-[#2E7D32]"><span>10% Auto Discount</span><span>-₹{totals.autoDiscount}</span></div>}
              {totals.prepaidDiscount > 0 && <div className="flex justify-between text-[#2E7D32]"><span>5% Prepaid Discount</span><span>-₹{totals.prepaidDiscount}</span></div>}
              <div className="flex justify-between"><span>Shipping</span><span>{totals.shippingFee === 0 ? "FREE" : `₹${totals.shippingFee}`}</span></div>
              <div className="flex justify-between font-bold text-base border-t border-[#EAE6DF] pt-3">
                <span>{totals.isFreePrOrder ? "Total (FREE PR GIFT)" : "Total"}</span>
                <span>₹{totals.total}</span>
              </div>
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
