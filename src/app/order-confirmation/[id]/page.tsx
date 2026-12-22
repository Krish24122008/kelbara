"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2, Printer } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function OrderConfirmationPage() {
  const params = useParams();
  const id = String(params.id || "");
  const order = useStore((s) => s.orders.find((o) => o.id === id) || s.orders[0]);

  if (!order) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-14 text-center space-y-6">
      <CheckCircle2 className="w-16 h-16 text-[#2E7D32] mx-auto" />
      <h1 className="font-serif text-3xl uppercase tracking-[0.12em]">Order Confirmed!</h1>
      <p className="text-sm text-[#6B6B6B]">Thank you for shopping with Kelbara. Your order ID is <strong className="text-black">{order.id}</strong>.</p>
      <div className="border border-[#EAE6DF] p-6 text-left text-xs space-y-3 bg-[#FAF8F5]">
        <div className="flex justify-between"><span>Payment Method</span><strong>{order.paymentMethod}</strong></div>
        <div className="flex justify-between"><span>Delivery To</span><strong>{order.address.city}, {order.address.state} - {order.address.pincode}</strong></div>
        <div className="flex justify-between"><span>Estimated Delivery</span><strong>3-5 Business Days</strong></div>
        <div className="flex justify-between border-t border-[#EAE6DF] pt-2 text-sm font-bold"><span>Total Paid</span><span>₹{order.total}</span></div>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <button onClick={() => window.print()} className="border border-black px-6 py-3 text-xs uppercase tracking-[0.14em] flex items-center gap-2">
          <Printer className="w-4 h-4" /> Print Invoice
        </button>
        <Link href={`/track-order?id=${order.id}`} className="bg-black text-white px-6 py-3 text-xs uppercase tracking-[0.14em]">
          Track Order
        </Link>
        <Link href="/shop" className="border border-[#EAE6DF] px-6 py-3 text-xs uppercase tracking-[0.14em]">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
