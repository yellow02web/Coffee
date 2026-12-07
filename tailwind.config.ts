import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#1e1e1e",
        foreground: "#e8e8e8",
        muted: "#6b7280",
        card: "#262626",
        "card-foreground": "#e8e8e8",
        popover: "#262626",
        "popover-foreground": "#e8e8e8",
        border: "#333333",
        accent: "#c9a86c",
        "accent-foreground": "#1a1a1a",
        "muted-foreground": "#a3a3a3",
        ink: "#e8e8e8",
        paper: "#262626",
        "paper-muted": "#2e2e2e",
        "border-light": "#3d3d3d",
        amber: "#c9a86c",
        "amber-light": "#d4b87c",
        "amber-bg": "#3d3015",
        "text-muted": "#a3a3a3",
        "text-light": "#d4d4d4",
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
