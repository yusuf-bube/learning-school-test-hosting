/** @type {import('tailwindcss').Config} */
const { fontFamily } = require("tailwindcss/defaultTheme")

module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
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
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          1: "hsl(var(--chart-1))",
          2: "hsl(var(--chart-2))",
          3: "hsl(var(--chart-3))",
          4: "hsl(var(--chart-4))",
          5: "hsl(var(--chart-5))",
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
      },

      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },

      fontFamily: {
        sans: ["var(--font-geist)", ...fontFamily.sans],
      },

      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme("colors.foreground"),
            "--tw-prose-body": theme("colors.foreground"),

            h1: {
              fontWeight: "800",
              fontSize: "48px",
              lineHeight: "48px",
              letterSpacing: "-0.4px",
            },
            h2: {
              fontWeight: "600",
              fontSize: "30px",
              lineHeight: "36px",
              letterSpacing: "-0.4px",
            },
            h3: {
              fontWeight: "600",
              fontSize: "24px",
              lineHeight: "32px",
              letterSpacing: "-0.4px",
            },
            h4: {
              fontWeight: "800",
              fontSize: "20px",
              lineHeight: "28px",
              letterSpacing: "-0.4px",
            },

            p: {
              fontWeight: "400",
              fontSize: "16px",
              lineHeight: "28px",
            },

            blockquote: {
              fontWeight: "400",
              fontSize: "16px",
              lineHeight: "24px",
              fontStyle: "italic",
              borderLeftColor: theme("colors.muted.foreground"),
            },

            code: {
              backgroundColor: theme("colors.muted.DEFAULT"),
              padding: theme("spacing.1"),
              borderRadius: theme("borderRadius.md"),
            },

            pre: {
              backgroundColor: theme("colors.zinc.900"),
              overflowX: "auto",
              color: theme("colors.primary"),
            },

            ul: {
              fontWeight: "400",
              fontSize: "16px",
              lineHeight: "28px",
            },

            small: {
              fontWeight: "500",
              fontSize: "14px",
              lineHeight: "14px",
            },

            strong: {
              color: theme("colors.primary.dark"),
              fontWeight: "600",
              fontSize: "16px",
              lineHeight: "28px",
            },
          },
        },
      }),
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
  ],
}
