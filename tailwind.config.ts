import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        // Twilight Sunset palette
        neutral: {
          white: "#FFFFFF",
          slate: "#0F172A",
        },
        velvet: {
          DEFAULT: "#3D348B",
          deep: "#322A73",
        },
        slateblue: {
          DEFAULT: "#7678ED",
          soft: "#9698E8",
        },
        flame: {
          amber: "#FFC82D",
          orange: "#FFC82D",
          red: "#F35B04",
        },
        brand: {
          DEFAULT: "#FFC82D",
          light: "#FFD856",
          dark: "#E6B325",
        },
        cinema: {
          dark: "#101423",
        },
        skyto: {
          top: "#7678ED",
          bottom: "#3D348B",
        },
      },
      boxShadow: {
        soft: "0 30px 70px -34px rgba(15, 23, 42, 0.10)",
        softsm: "0 14px 34px -16px rgba(15, 23, 42, 0.08)",
        float: "0 24px 50px -20px rgba(15, 23, 42, 0.12)",
        ink: "0 16px 34px -14px rgba(15, 23, 42, 0.20)",
        brand: "0 16px 34px -14px rgba(255, 200, 45, 0.45)",
        "brand-yellow": "0 16px 34px -14px rgba(250, 204, 21, 0.30)",
        insetsoft:
          "inset 0 6px 16px rgba(15, 23, 42, 0.06), inset 0 -3px 8px rgba(255, 255, 255, 0.7)",
      },
      borderRadius: {
        shell: "2rem",
        card: "1.5rem",
        inner: "0.75rem",
        ui: "0.5rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "marquee-rtl": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "marquee-rtl": "marquee-rtl 36s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
