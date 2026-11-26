import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Geist", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        display: ["var(--font-sans)", "Geist", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      colors: {
        charcoal: {
          DEFAULT: "#121214",
          50: "#27272a",
          100: "#222225",
          200: "#1c1c1f",
          300: "#18181b",
          400: "#141416",
          500: "#121214",
          600: "#0f0f11",
          700: "#0c0c0e",
          800: "#09090b",
          900: "#050506",
        },
      },
    },
  },
  plugins: [],
};
export default config;
