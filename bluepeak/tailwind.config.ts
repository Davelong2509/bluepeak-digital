import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050A16",
          900: "#0A1124",
          850: "#0C1530",
          800: "#0F1D3F",
          700: "#15294F",
          600: "#1C3567",
        },
        royal: "#1D4ED8",
        cobalt: "#2563EB",
        electric: "#3B82F6",
        sky: "#38BDF8",
        ice: "#EAF1FF",
        brand: {
          navy: "#0A1124",
          royal: "#1D4ED8",
          blue: "#2563EB",
          electric: "#3B82F6",
          sky: "#38BDF8",
          ice: "#EAF1FF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      boxShadow: {
        glow: "0 0 90px -20px rgba(59,130,246,0.55)",
        "glow-sm": "0 0 50px -16px rgba(56,189,248,0.5)",
        card: "0 40px 80px -40px rgba(2,8,23,0.8)",
        ring: "inset 0 1px 0 0 rgba(255,255,255,0.08)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-18px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        pulseglow: {
          "0%,100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        float: "float 9s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        pulseglow: "pulseglow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
