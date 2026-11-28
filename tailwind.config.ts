import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/(public)/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "potensia-green": {
          DEFAULT: "#1a5c38",
          light: "#2d7a50",
          dark: "#0f3d25",
          50: "#f0f9f4",
          100: "#dcf0e5",
          200: "#bbe0ce",
          300: "#8dc7ae",
          400: "#58a785",
          500: "#358a68",
          600: "#1a5c38",
          700: "#174e30",
          800: "#143f27",
          900: "#0f3020",
        },
        "potensia-gold": {
          DEFAULT: "#c9a227",
          light: "#e0b93b",
          dark: "#a07d1a",
        },
        "potensia-blue": {
          DEFAULT: "#1a4a7a",
          light: "#2563ab",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      backgroundImage: {
        "hero-pattern":
          "linear-gradient(135deg, #0f3d25 0%, #1a5c38 50%, #1a4a7a 100%)",
        "card-pattern":
          "linear-gradient(135deg, rgba(26,92,56,0.05) 0%, rgba(201,162,39,0.05) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
