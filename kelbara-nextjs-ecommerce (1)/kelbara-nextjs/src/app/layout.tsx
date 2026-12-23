import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import GlobalShell from "@/components/GlobalShell";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "KELBARA | India's Trusted Beauty & Skincare Brand",
  description:
    "Shop luxury makeup, skincare, lips, eyes, face tints, and nail enamels formulated for Indian skin tones. Free shipping above ₹599.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased bg-white text-[#111111]">
        <GlobalShell>{children}</GlobalShell>
      </body>
    </html>
  );
}
