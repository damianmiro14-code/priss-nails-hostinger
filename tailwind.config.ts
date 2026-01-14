import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx}", "./content/**/*.mdx"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
        serif: ["var(--font-playfair)", "ui-serif", "Georgia"],
      },
      colors: {
        blush: {
          50: "#fbf6f7",
          100: "#f7ecef",
          200: "#efd8df",
          300: "#e3b8c6",
          400: "#d08fa6",
          500: "#b96a86",
          600: "#9c4f6a",
          700: "#7c3b52",
          800: "#5a2a3b",
          900: "#3e1c28"
        },
        wine: {
          50: "#fbf6f7",
          100: "#f5e7ec",
          200: "#ebc9d5",
          300: "#dca0b5",
          400: "#c56e8d",
          500: "#a94b6d",
          600: "#8c3555",
          700: "#6c2641",
          800: "#4a192c",
          900: "#2f0f1b"
        }
      },
      boxShadow: {
        soft: "0 12px 30px rgba(47, 15, 27, 0.08)",
        ring: "0 0 0 1px rgba(47, 15, 27, 0.10)",
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    },
  },
  plugins: [],
} satisfies Config;
