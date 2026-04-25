import type { Config } from "tailwindcss";

const config: Config = {
  content:[
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B1021", // Ana arka plan
        surface: "#111827", // Kartlar vb. için alternatif yüzey
        neon: {
          DEFAULT: "#39FF14", // Neon Yeşil
          glow: "rgba(57, 255, 20, 0.5)",
        },
        glass: {
          bg: "rgba(255, 255, 255, 0.05)",
          border: "rgba(255, 255, 255, 0.1)",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading:["var(--font-space-grotesk)", "sans-serif"],
      },
      boxShadow: {
        'neon': '0 0 15px rgba(57, 255, 20, 0.4)',
        'neon-hover': '0 0 25px rgba(57, 255, 20, 0.6)',
      }
    },
  },
  plugins:[],
};

export default config;