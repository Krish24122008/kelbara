"use client";
import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import SearchModal from "./SearchModal";
import AccountDrawer from "./AccountDrawer";
import QuickViewModal from "./QuickViewModal";
import ToastContainer from "./ToastContainer";
import { captureOrderSource } from "@/lib/tracking";
import { useStore } from "@/store/useStore";

export default function GlobalShell({ children }: { children: React.ReactNode }) {
  const setOrderSource = useStore((s) => s.setOrderSource);

  useEffect(() => {
    const src = captureOrderSource();
    if (src) setOrderSource(src);
  }, [setOrderSource]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <SearchModal />
      <AccountDrawer />
      <QuickViewModal />
      <ToastContainer />
    </div>
  );
}
