"use client";
import { useStore } from "@/store/useStore";

export default function ToastContainer() {
  const { toasts } = useStore();
  return (
    <div className="fixed bottom-12 right-4 z-[60] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`px-4 py-2.5 text-xs font-medium shadow-lg border ${
            t.type === "success"
              ? "bg-black text-white border-[#C9A97E]"
              : t.type === "error"
              ? "bg-[#D32F2F] text-white border-[#D32F2F]"
              : "bg-white text-black border-black"
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
