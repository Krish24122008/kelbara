"use client";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useStore } from "@/store/useStore";
import { calculateTotals } from "@/lib/pricing";

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart, coupon } = useStore();
  if (!cartOpen) return null;

  const summary = calculateTotals(cart, { coupon, paymentMode: "prepaid" });
  const freeShipGap = Math.max(0, 599 - summary.subtotal);
  const progress = Math.min(100, (summary.subtotal / 599) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/60" onClick={() => setCartOpen(false)} />
      <aside className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="p-5 border-b border-[#EAE6DF] flex items-center justify-between bg-black text-white">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase">
            <ShoppingBag className="w-4 h-4 text-[#C9A97E]" />
            <span>Your Bag ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
          </div>
          <button onClick={() => setCartOpen(false)} aria-label="Close bag"><X className="w-5 h-5" /></button>
        </div>

        {/* Free Shipping bar */}
        <div className="px-5 py-3 bg-[#FAF8F5] border-b border-[#EAE6DF]">
          <p className="text-[11px] font-medium mb-1.5">
            {freeShipGap === 0
              ? "Unlocked: FREE Shipping on your order!"
              : `Add ₹${freeShipGap} more for FREE Shipping`}
          </p>
          <div className="h-1.5 bg-[#EAE6DF] overflow-hidden">
            <div className="h-full bg-[#C9A97E] transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <ShoppingBag className="w-10 h-10 mx-auto text-[#EAE6DF]" />
              <p className="text-sm text-[#6B6B6B]">Your shopping bag is empty.</p>
              <Link
                href="/shop"
                onClick={() => setCartOpen(false)}
                className="inline-block bg-black text-white px-6 py-2.5 text-xs uppercase tracking-[0.14em]"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.productId}-${item.shade.name}`} className="flex gap-3 border-b border-[#EAE6DF] pb-4">
                <img src={item.image} alt={item.name} className="w-16 h-20 object-cover border border-[#EAE6DF]" />
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="text-xs font-medium line-clamp-2 hover:text-[#C9A97E]"
                  >
                    {item.name}
                  </Link>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-3 h-3 rounded-full border border-[#ccc]" style={{ backgroundColor: item.shade.hex }} />
                    <span className="text-[11px] text-[#6B6B6B]">{item.shade.name}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="flex items-center border border-[#EAE6DF]">
                      <button
                        onClick={() => updateQty(item.productId, item.shade.name, -1)}
                        className="p-1.5 hover:bg-[#FAF8F5]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.productId, item.shade.name, 1)}
                        className="p-1.5 hover:bg-[#FAF8F5]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold">₹{item.price * item.quantity}</span>
                      <button
                        onClick={() => removeFromCart(item.productId, item.shade.name)}
                        className="text-[#999] hover:text-[#D32F2F]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-[#EAE6DF] bg-[#FAF8F5] space-y-2.5 text-xs">
            <div className="flex justify-between"><span>Subtotal</span><span>₹{summary.subtotal}</span></div>
            {summary.autoDiscount > 0 && (
              <div className="flex justify-between text-[#2E7D32]">
                <span>10% Off (Orders above ₹899)</span>
                <span>-₹{summary.autoDiscount}</span>
              </div>
            )}
            <div className="flex justify-between text-[#2E7D32]">
              <span>Extra 5% Prepaid Discount</span>
              <span>-₹{summary.prepaidDiscount}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{summary.shippingFee === 0 ? "FREE" : `₹${summary.shippingFee}`}</span>
            </div>
            <div className="flex justify-between font-bold text-sm border-t border-[#EAE6DF] pt-2.5">
              <span>Estimated Total</span>
              <span>₹{summary.total}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                href="/cart"
                onClick={() => setCartOpen(false)}
                className="text-center border border-black py-3 text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-black hover:text-white transition"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="text-center bg-black text-white py-3 text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-[#C9A97E] hover:text-black transition"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
