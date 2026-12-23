import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        kelbara: {
          black: "#000000",
          white: "#FFFFFF",
          gold: "#C9A97E",
          goldLight: "#D4B483",
          hero: "#D8C8C0",
          border: "#EAE6DF",
          sale: "#D32F2F",
          success: "#2E7D32",
          text: "#111111",
          muted: "#6B6B6B",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Playfair Display", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
