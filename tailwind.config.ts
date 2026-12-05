import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1a1a1a",
        paper: "#fafafa",
        "paper-muted": "#f5f5f5",
        "border-light": "#e5e5e5",
        amber: "#b8860b",
        "amber-light": "#daa520",
        "amber-bg": "#fff8e7",
        "text-muted": "#666666",
        "text-light": "#999999",
        volt: "#3B82F6",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: { tightest: "-0.045em" },
    },
  },
  plugins: [],
} satisfies Config;
