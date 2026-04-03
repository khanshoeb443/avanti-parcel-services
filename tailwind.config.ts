import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1D3A",
          50: "#E8EDF5",
          100: "#C5D0E4",
          200: "#8FA6C7",
          300: "#5A7CAA",
          400: "#2E5590",
          500: "#0B1D3A",
          600: "#091629",
          700: "#060F1B",
          800: "#03070D",
          900: "#010305",
        },
        brand: {
          DEFAULT: "#F97316",
          50: "#FFF4ED",
          100: "#FFE4CC",
          200: "#FFC499",
          300: "#FF9F5E",
          400: "#F97316",
          500: "#EA6A0B",
          600: "#C45507",
          700: "#9D4405",
          800: "#7B3504",
          900: "#5A2802",
        },
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-right": "slideRight 0.5s ease-out forwards",
        float: "float 3s ease-in-out infinite",
        pulse_slow: "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      backgroundImage: {
        "hero-pattern": "url('/images/hero-bg.svg')",
        "diagonal-stripe":
          "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(249,115,22,0.04) 10px, rgba(249,115,22,0.04) 20px)",
      },
    },
  },
  plugins: [],
};
export default config;
