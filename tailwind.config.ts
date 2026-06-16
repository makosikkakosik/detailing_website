import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        carbon: "#111111",
        graphite: "#171717",
        gold: "#D4AF37",
        "gold-light": "#F3D57A",
        muted: "#B8B8B8"
      },
      fontFamily: {
        display: ["var(--font-display)", "Bebas Neue", "Anton", "Impact", "sans-serif"],
        body: ["var(--font-body)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(212,175,55,0.22)",
        "gold-soft": "0 18px 60px rgba(212,175,55,0.12)"
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #F3D57A 0%, #D4AF37 45%, #896C18 100%)",
        "glass-gradient": "linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))"
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }
  },
  plugins: []
};

export default config;
