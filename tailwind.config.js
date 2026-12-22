/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx,mdx}",
    "./src/components/**/*.{js,jsx,mdx}",
    "./src/app/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: "#122127",
          900: "#1c333c",
          800: "#274652",
          700: "#355d6b",
          600: "#497381",
        },
        glacier: {
          500: "#638c99",
          400: "#82a8b4",
          300: "#a8c5ce",
          200: "#c8dce2",
          100: "#dfebef",
        },
        ice: {
          50: "#f4f8fa",
          100: "#e6eff2",
          200: "#d4e3e8",
          300: "#bdd1d8",
        },
        /* Harmonized glassmorphic aliases for existing utility classes */
        maroon: {
          950: "#122127",
          900: "#1c333c",
          800: "#274652",
          700: "#355d6b",
          600: "#497381",
        },
        ivory: {
          50: "#f4f8fa",
          100: "#e4edf0",
          200: "#cfdfe4",
          300: "#b4cbd2",
        },
        gold: {
          300: "#d9edf2",
          400: "#a8c9d3",
          500: "#7ea6b3",
          600: "#3d6673",
        },
        ink: {
          dark: "#13242a",
          muted: "#47626b",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass:
          "0 20px 50px -15px rgba(12, 28, 34, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.28)",
        "glass-light":
          "0 16px 38px -14px rgba(18, 40, 48, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.78)",
        royal:
          "0 20px 50px -15px rgba(12, 28, 34, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.28)",
        card: "0 14px 34px -12px rgba(18, 40, 48, 0.16)",
      },
    },
  },
  plugins: [],
};
