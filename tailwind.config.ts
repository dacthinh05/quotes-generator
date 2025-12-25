import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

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
        heading: ["Space Grotesk", "Archivo Black", "sans-serif"],
        body: ["Inter", "sans-serif"],
        display: ["Archivo Black", "sans-serif"],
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
        // Color Schemes for Quote Templates
        scheme: {
          cyber: {
            bg: "hsl(var(--scheme-cyber-bg))",
            accent: "hsl(var(--scheme-cyber-accent))",
            text: "hsl(var(--scheme-cyber-text))",
          },
          bold: {
            bg: "hsl(var(--scheme-bold-bg))",
            accent: "hsl(var(--scheme-bold-accent))",
            text: "hsl(var(--scheme-bold-text))",
          },
          pastel: {
            bg: "hsl(var(--scheme-pastel-bg))",
            accent: "hsl(var(--scheme-pastel-accent))",
            text: "hsl(var(--scheme-pastel-text))",
          },
          mono: {
            bg: "hsl(var(--scheme-mono-bg))",
            accent: "hsl(var(--scheme-mono-accent))",
            text: "hsl(var(--scheme-mono-text))",
          },
          earth: {
            bg: "hsl(var(--scheme-earth-bg))",
            accent: "hsl(var(--scheme-earth-accent))",
            text: "hsl(var(--scheme-earth-text))",
          },
          miami: {
            bg: "hsl(var(--scheme-miami-bg))",
            accent: "hsl(var(--scheme-miami-accent))",
            text: "hsl(var(--scheme-miami-text))",
          },
          industrial: {
            bg: "hsl(var(--scheme-industrial-bg))",
            accent: "hsl(var(--scheme-industrial-accent))",
            text: "hsl(var(--scheme-industrial-text))",
          },
          sunset: {
            bg: "hsl(var(--scheme-sunset-bg))",
            accent: "hsl(var(--scheme-sunset-accent))",
            text: "hsl(var(--scheme-sunset-text))",
          },
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        brutal: "6px 6px 0px hsl(var(--foreground))",
        "brutal-lg": "10px 10px 0px hsl(var(--foreground))",
        "brutal-sm": "4px 4px 0px hsl(var(--foreground))",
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
        "brutal-float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "brutal-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "brutal-float": "brutal-float 3s ease-in-out infinite",
        "brutal-pulse": "brutal-pulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
