import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./templates/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      fontFamily: {
        sans: [
          "var(--font-jakarta)",
          "var(--font-noto-sans)",
          "var(--font-noto-devanagari)",
          "var(--font-noto-tamil)",
          "var(--font-noto-telugu)",
          "var(--font-noto-kannada)",
          "var(--font-noto-bengali)",
          "var(--font-noto-gujarati)",
          "var(--font-noto-gurmukhi)",
          "var(--font-noto-urdu)",
          "system-ui",
          "sans-serif",
        ],
        serif: [
          "var(--font-cormorant)",
          "var(--font-noto-serif)",
          "var(--font-noto-devanagari)",
          "var(--font-noto-tamil)",
          "var(--font-noto-telugu)",
          "var(--font-noto-kannada)",
          "var(--font-noto-bengali)",
          "var(--font-noto-gujarati)",
          "var(--font-noto-gurmukhi)",
          "var(--font-noto-urdu)",
          "Georgia",
          "serif",
        ],
        editorial: [
          "var(--font-playfair)",
          "var(--font-noto-serif)",
          "var(--font-noto-devanagari)",
          "var(--font-noto-urdu)",
          "Georgia",
          "serif",
        ],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        surface: "hsl(var(--surface))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        gold: {
          DEFAULT: "hsl(var(--gold))",
          soft: "hsl(var(--gold-soft))",
          foreground: "hsl(var(--gold-foreground))",
        },
        emerald: {
          DEFAULT: "hsl(var(--trust))",
          soft: "hsl(var(--trust-soft))",
          foreground: "hsl(var(--trust-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        heirloom:
          "0 10px 30px -10px rgba(122, 28, 40, 0.08), 0 4px 12px -4px rgba(34, 24, 26, 0.05)",
        "heirloom-lg":
          "0 24px 48px -12px rgba(122, 28, 40, 0.14), 0 8px 20px -6px rgba(34, 24, 26, 0.08)",
        a4: "0 20px 50px -12px rgba(34, 24, 26, 0.18), 0 0 0 1px rgba(184, 132, 34, 0.18)",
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
        "accordion-down": "accordion-down 0.22s ease-out",
        "accordion-up": "accordion-up 0.22s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
