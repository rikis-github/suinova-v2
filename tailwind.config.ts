import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0C0D0E",
        stone: "#F2ECE6",
        ember: "#C86B3C",
        moss: "#2F3E37",
        dusk: "#1B2024"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px -40px rgba(12, 13, 14, 0.8)",
        glow: "0 0 0 1px rgba(200, 107, 60, 0.4), 0 20px 80px -40px rgba(200, 107, 60, 0.8)"
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(12, 13, 14, 0.06) 1px, transparent 0)",
        "hero": "linear-gradient(120deg, rgba(12, 13, 14, 0.78), rgba(12, 13, 14, 0.15)), url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=2000&q=80')"
      }
    }
  },
  plugins: []
};

export default config;
