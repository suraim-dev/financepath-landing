import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#E4F222",
          bg: "#010518",
          "bg-secondary": "#0a0f2c",
          "bg-card": "#0d1230",
          muted: "#1a2040",
          border: "#1e2547",
          "text-muted": "#7882a4",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      fontSize: {
        "hero": ["64px", { lineHeight: "1.1", fontWeight: "700" }],
        "h2": ["48px", { lineHeight: "1.15", fontWeight: "600" }],
        "h3": ["32px", { lineHeight: "1.25", fontWeight: "600" }],
        "body": ["18px", { lineHeight: "1.6" }],
      },
      borderRadius: {
        none: "0px",
        DEFAULT: "0px",
        sm: "0px",
        md: "0px",
        lg: "0px",
        xl: "0px",
        "2xl": "0px",
        full: "9999px",
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(228, 242, 34, 0.15), transparent)",
        "card-gradient": "linear-gradient(135deg, rgba(228,242,34,0.05) 0%, transparent 60%)",
        "glow": "radial-gradient(circle, rgba(228,242,34,0.2) 0%, transparent 70%)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "pulse-lime": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(228,242,34,0.4)" },
          "50%": { boxShadow: "0 0 0 8px rgba(228,242,34,0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out",
        "fade-in": "fade-in 0.4s ease-out",
        "pulse-lime": "pulse-lime 2s infinite",
      },
      boxShadow: {
        "card": "0 4px 24px rgba(0,0,0,0.3)",
        "card-hover": "0 8px 40px rgba(228,242,34,0.08)",
        "lime-glow": "0 0 30px rgba(228,242,34,0.15)",
        "lime-glow-sm": "0 0 12px rgba(228,242,34,0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
