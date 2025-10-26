import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef6ff",
          100: "#d9ecff",
          200: "#b3d8ff",
          300: "#82bdff",
          400: "#529aff",
          500: "#2f75f7",
          600: "#1f57d4",
          700: "#1b45ab",
          800: "#1a3b88",
          900: "#1b346f"
        },
        accent: {
          500: "#fcb040"
        },
        neutral: {
          900: "#111827"
        }
      },
      fontFamily: {
        sans: ["'Inter'", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        subtle: "0 10px 30px -12px rgba(15, 23, 42, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
