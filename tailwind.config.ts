import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        serif: ["Baloo 2", "Noto Sans SC", "sans-serif"], // headings (class name kept from the old theme)
        sans: ["Noto Sans", "Noto Sans SC", "sans-serif"],
        hanzi: ["LXGW WenKai", "Noto Serif SC", "serif"],
        display: ["Baloo 2", "Noto Sans SC", "sans-serif"],
        body: ["Noto Sans", "Noto Sans SC", "sans-serif"],
      },
      boxShadow: {
        sticker: "var(--sticker-shadow)",
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        brand: "hsl(var(--brand))",
        edge: "hsl(var(--edge))",
        blush: {
          DEFAULT: "hsl(var(--blush))",
          soft: "hsl(var(--blush-soft))",
        },
        spark: {
          DEFAULT: "hsl(var(--spark))",
          soft: "hsl(var(--spark-soft))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          soft: "hsl(var(--success-soft))",
        },
        error: {
          DEFAULT: "hsl(var(--error))",
          soft: "hsl(var(--error-soft))",
        },
        hsk1: "hsl(var(--hsk1))",
        hsk2: "hsl(var(--hsk2))",
        hsk3: "hsl(var(--hsk3))",
        hsk4: "hsl(var(--hsk4))",
        hsk5: "hsl(var(--hsk5))",
        hsk6: "hsl(var(--hsk6))",
        hsk7: "hsl(var(--hsk7))",
        "zhu-hong": "hsl(var(--zhu-hong))",
        "yue-bai": "hsl(var(--yue-bai))",
        "sha-se": "hsl(var(--sha-se))",
        "song-lv": "hsl(var(--song-lv))",
        "teng-huang": "hsl(var(--teng-huang))",
        "mo-se": "hsl(var(--mo-se))",
        "cang-se": "hsl(var(--cang-se))",
        "ai-lv": "hsl(var(--ai-lv))",
        "shan-hu": "hsl(var(--shan-hu))",
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
