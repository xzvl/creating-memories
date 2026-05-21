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
        surface: "#fff8f4",
        "surface-dim": "#e2d8d1",
        "surface-container-low": "#fcf2ea",
        primary: "#a67b5b",
        "on-surface": "#2c2724",
        "on-surface-variant": "#635c58",
        "outline-variant": "#e2d8d1",
      },
      fontFamily: {
        serif: ["var(--font-eb-garamond)", "serif"],
        sans: ["var(--font-montserrat)", "sans-serif"],
      },
      maxWidth: {
        "container-max": "1200px",
      },
      spacing: {
        "margin-desktop": "64px",
        "margin-mobile": "24px",
        gutter: "2rem",
      },
      borderRadius: {
        "round-four": "4px",
      },
    },
  },
  plugins: [],
};

export default config;
