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
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          red: "#dc2626",
          "red-hover": "#b91c1c",
          "red-light": "#fef2f2",
          "red-border": "#fecaca",
          dark: "#111827",
          muted: "#6b7280",
          border: "#e5e7eb",
          "border-hover": "#d1d5db",
          card: "#ffffff",
          "card-hover": "#f9fafb",
          surface: "#f5f5f7",
        },
      },
    },
  },
  plugins: [],
};
export default config;
