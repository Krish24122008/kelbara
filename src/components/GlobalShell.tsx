"use client";
import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import SearchModal from "./SearchModal";
import AccountDrawer from "./AccountDrawer";
import QuickViewModal from "./QuickViewModal";
import ToastContainer from "./ToastContainer";

export default function GlobalShell({ children }: { children: React.ReactNode }) {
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
