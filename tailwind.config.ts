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
        brand: {
          DEFAULT: "#D6B588",
          dark: "#C4A070",
          light: "#E8D5B2",
          muted: "#F5EDE4",
          50: "#FAF6F0",
          100: "#F5EDE4",
          200: "#E8D5B8",
          300: "#D6B588",
          400: "#C4A070",
          500: "#B08A5C",
          600: "#967248",
          700: "#7A5C3A",
          800: "#5E462C",
          900: "#422F1E",
        },
        black: {
          DEFAULT: "#000000",
          soft: "#1A1A1A",
          900: "#2D2D2D",
          800: "#3D3D3D",
          700: "#4D4D4D",
          600: "#6B6B6B",
          500: "#8A8A8A",
          400: "#A8A8A8",
          300: "#D4D4D4",
          200: "#E8E8E8",
          100: "#F5F5F5",
        },
        cream: "#FAF8F6",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      spacing: {
        "10": "3.5rem",
        "18": "4.5rem",
        "25": "5.5rem",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
