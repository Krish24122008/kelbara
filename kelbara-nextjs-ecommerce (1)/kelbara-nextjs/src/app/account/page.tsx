"use client";
import Link from "next/link";
import { Award } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function AccountPage() {
  const { user, orders, logout } = useStore();
  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-serif text-2xl uppercase tracking-widest">My Account</h1>
        <p className="text-sm text-[#6B6B6B]">Please sign in from the top header icon to view your profile and orders.</p>
      </div>
    );
  }
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      <div className="bg-black text-white p-6 sm:p-8 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="font-serif text-2xl uppercase tracking-[0.14em]">{user.name}</h1>
          <p className="text-xs text-[#CCCCCC] mt-1">{user.email} • {user.mobile}</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-[#C9A97E] text-sm font-semibold">
            <Award className="w-5 h-5" /> {user.points} Beauty Points
          </div>
          <button onClick={logout} className="border border-white px-4 py-2 text-xs uppercase">Logout</button>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="font-serif text-xl uppercase tracking-[0.12em]">Order History</h2>
        <div className="overflow-x-auto border border-[#EAE6DF]">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#FAF8F5] border-b border-[#EAE6DF] uppercase tracking-wider">
              <tr>
                <th className="p-3">Order ID</th>
                <th className="p-3">Items</th>
                <th className="p-3">Total</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-[#EAE6DF]">
                  <td className="p-3 font-semibold">{o.id}</td>
                  <td className="p-3">{o.items.length} item(s)</td>
                  <td className="p-3 font-bold">₹{o.total}</td>
                  <td className="p-3"><span className="bg-[#FAF8F5] border border-[#C9A97E] px-2 py-0.5">{o.status}</span></td>
                  <td className="p-3"><Link href="/track-order" className="underline">Track</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
