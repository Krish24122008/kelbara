"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ShieldCheck, Loader2, QrCode, CreditCard, Landmark, Wallet, Banknote } from "lucide-react";
import { useStore } from "@/store/useStore";
import { calculateTotals } from "@/lib/pricing";

export default function CheckoutPaymentPage() {
  const router = useRouter();
  const { cart, addresses, selectedAddressId, deliverySpeed, coupon, giftWrap, setGiftWrap, placeOrder, pushToast } = useStore();
  const [mode, setMode] = useState<"prepaid" | "cod">("prepaid");
  const [method, setMethod] = useState<"upi" | "card" | "netbanking" | "wallet">("upi");
  const [vpa, setVpa] = useState("ananya@okaxis");
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [bank, setBank] = useState("HDFC Bank");
  const [walletApp, setWalletApp] = useState("Paytm");
  const [simulateFail, setSimulateFail] = useState(false);
  const [processing, setProcessing] = useState(false);

  const totals = calculateTotals(cart, { coupon, paymentMode: mode, deliverySpeed, giftWrap });
  const address = addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const handlePay = () => {
    if (cart.length === 0) {
      pushToast("Your cart is empty", "error");
      return;
    }
    if (mode === "prepaid" && method === "upi" && !/@(okaxis|ybl|paytm|ibl|okicici|okhdfcbank)$/i.test(vpa.trim())) {
      pushToast("Enter valid UPI ID (e.g. name@okaxis, @ybl, @paytm)", "error");
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      if (simulateFail) {
        pushToast("Payment declined (demo simulation). Retry or switch method.", "error");
        return;
      }
      const orderId = `KLB-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      placeOrder({
        id: orderId,
        createdAt: new Date().toISOString(),
        items: cart,
        address,
        deliverySpeed,
        paymentMode: mode,
        paymentMethod: mode === "cod" ? "Cash on Delivery" : method === "upi" ? `UPI (${vpa})` : method === "card" ? "Credit/Debit Card" : method === "netbanking" ? `Netbanking (${bank})` : `Wallet (${walletApp})`,
        couponCode: coupon,
        subtotal: totals.subtotal,
        discount: totals.autoDiscount + totals.couponDiscount,
        prepaidDiscount: totals.prepaidDiscount,
        shippingFee: totals.shippingFee,
        codFee: totals.codFee,
        giftWrap,
        total: totals.total,
        status: "Order Placed",
      });
      router.push(`/order-confirmation/${orderId}`);
    }, 2500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-center gap-6 text-[11px] uppercase tracking-[0.16em] mb-8">
        <span className="text-[#2E7D32]">✓ 1. Address</span>
        <span className="font-bold border-b-2 border-black pb-1">2. Payment</span>
        <span className="text-[#999]">3. Confirmation</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => setMode("prepaid")} className={`border p-4 text-left ${mode === "prepaid" ? "border-black bg-black text-white" : "border-[#EAE6DF]"}`}>
              <p className="text-xs font-bold uppercase tracking-wider">Prepaid Order</p>
              <p className="text-[11px] text-[#C9A97E] mt-0.5">Extra 5% Instant Discount</p>
            </button>
            <button onClick={() => setMode("cod")} className={`border p-4 text-left ${mode === "cod" ? "border-black bg-black text-white" : "border-[#EAE6DF]"}`}>
              <p className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"><Banknote className="w-4 h-4" /> Cash on Delivery</p>
              <p className="text-[11px] opacity-75 mt-0.5">₹49 handling fee</p>
            </button>
          </div>

          {mode === "prepaid" ? (
            <div className="border border-[#EAE6DF] p-5 space-y-5">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "upi", label: "UPI / QR", icon: QrCode },
                  { id: "card", label: "Card", icon: CreditCard },
                  { id: "netbanking", label: "Netbanking", icon: Landmark },
                  { id: "wallet", label: "Wallets", icon: Wallet },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMethod(m.id as typeof method)}
                    className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border ${method === m.id ? "bg-black text-white border-black" : "border-[#EAE6DF]"}`}
                  >
                    <m.icon className="w-3.5 h-3.5" /> {m.label}
                  </button>
                ))}
              </div>

              {method === "upi" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider">UPI ID (GPay / PhonePe / Paytm / BHIM)</label>
                    <input value={vpa} onChange={(e) => setVpa(e.target.value)} className="w-full border border-[#EAE6DF] px-3 py-2.5 text-sm" />
                  </div>
                  <div className="border border-[#EAE6DF] p-4 text-center bg-[#FAF8F5]">
                    <QrCode className="w-16 h-16 mx-auto text-black" />
                    <p className="text-[10px] uppercase tracking-wider mt-1">Demo Scan &amp; Pay QR</p>
                  </div>
                </div>
              )}

              {method === "card" && (
                <div className="space-y-3">
                  <input
                    value={cardNum}
                    onChange={(e) => {
                      const raw = e.target.value.replace(/\D/g, "").slice(0, 16);
                      setCardNum(raw.replace(/(.{4})/g, "$1 ").trim());
                    }}
                    placeholder="4532 1234 5678 9012"
                    className="w-full border border-[#EAE6DF] px-3 py-2.5 text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM/YY" className="border border-[#EAE6DF] px-3 py-2.5 text-sm" />
                    <input value={cvv} onChange={(e) => setCvv(e.target.value.slice(0, 4))} placeholder="CVV" type="password" className="border border-[#EAE6DF] px-3 py-2.5 text-sm" />
                  </div>
                </div>
              )}

              {method === "netbanking" && (
                <div className="grid grid-cols-3 gap-2">
                  {["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", "Kotak", "IndusInd"].map((b) => (
                    <button key={b} onClick={() => setBank(b)} className={`border py-3 text-xs font-medium ${bank === b ? "border-black bg-[#FAF8F5]" : "border-[#EAE6DF]"}`}>
                      {b}
                    </button>
                  ))}
                </div>
              )}

              {method === "wallet" && (
                <div className="grid grid-cols-3 gap-2">
                  {["Paytm", "PhonePe", "Amazon Pay"].map((w) => (
                    <button key={w} onClick={() => setWalletApp(w)} className={`border py-3 text-xs font-medium ${walletApp === w ? "border-black bg-[#FAF8F5]" : "border-[#EAE6DF]"}`}>
                      {w}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="border border-[#EAE6DF] p-5 text-xs text-[#555]">
              Pay ₹{totals.total} in cash or UPI upon delivery. Includes ₹49 COD handling fee.
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border border-[#EAE6DF] p-4 bg-[#FAF8F5] text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={giftWrap} onChange={(e) => setGiftWrap(e.target.checked)} className="accent-black" />
              Add Kelbara Luxury Gift Wrap (+₹49)
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-[#6B6B6B]">
              <input type="checkbox" checked={simulateFail} onChange={(e) => setSimulateFail(e.target.checked)} className="accent-[#D32F2F]" />
              Simulate Failure (Demo)
            </label>
          </div>
        </div>

        <div className="lg:col-span-5 border border-[#EAE6DF] bg-[#FAF8F5] p-6 space-y-3 h-fit text-xs">
          <h2 className="font-serif text-lg uppercase tracking-[0.12em] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#2E7D32]" /> Secure Checkout
          </h2>
          <div className="flex justify-between"><span>Subtotal</span><span>₹{totals.subtotal}</span></div>
          {totals.autoDiscount > 0 && <div className="flex justify-between text-[#2E7D32]"><span>10% Auto Off</span><span>-₹{totals.autoDiscount}</span></div>}
          {totals.prepaidDiscount > 0 && <div className="flex justify-between text-[#2E7D32]"><span>5% Prepaid Off</span><span>-₹{totals.prepaidDiscount}</span></div>}
          {totals.codFee > 0 && <div className="flex justify-between"><span>COD Fee</span><span>₹{totals.codFee}</span></div>}
          {totals.giftWrapFee > 0 && <div className="flex justify-between"><span>Gift Wrap</span><span>₹{totals.giftWrapFee}</span></div>}
          <div className="flex justify-between"><span>Shipping</span><span>{totals.shippingFee === 0 ? "FREE" : `₹${totals.shippingFee}`}</span></div>
          <div className="flex justify-between font-bold text-base border-t border-[#EAE6DF] pt-3"><span>Total Payable</span><span>₹{totals.total}</span></div>
          <button
            disabled={processing}
            onClick={handlePay}
            className="w-full bg-black text-white py-3.5 text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 hover:bg-[#C9A97E] hover:text-black transition disabled:opacity-60"
          >
            {processing ? <><Loader2 className="w-4 h-4 animate-spin" /> Processing Payment...</> : `Pay ₹${totals.total}`}
          </button>
        </div>
      </div>
    </div>
  );
}
