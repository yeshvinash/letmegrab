import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "rgb(var(--primary) / <alpha-value>)",
        secondary: "rgb(var(--secondary) / <alpha-value>)",
        white: "rgb(var(--white) / <alpha-value>)",

        gray: {
          50: "rgb(var(--gray-50) / <alpha-value>)",
          100: "rgb(var(--gray-100) / <alpha-value>)",
          200: "rgb(var(--gray-200) / <alpha-value>)",
          300: "rgb(var(--gray-300) / <alpha-value>)",
          400: "rgb(var(--gray-400) / <alpha-value>)",
          900: "rgb(var(--gray-900) / <alpha-value>)",
        },

        blue: {
          400: "rgb(var(--blue-400) / <alpha-value>)",
          500: "rgb(var(--blue-500) / <alpha-value>)",
          600: "rgb(var(--blue-600) / <alpha-value>)",
          900: "rgb(var(--blue-900) / <alpha-value>)",
        },

        green: {
          300: "rgb(var(--green-300) / <alpha-value>)",
          400: "rgb(var(--green-400) / <alpha-value>)",
        },

        red: {
          500: "rgb(var(--red-500) / <alpha-value>)",
        },

        yellow: {
          500: "rgb(var(--yellow-500) / <alpha-value>)",
        },

        pink: "rgb(var(--pink) / <alpha-value>)",
        blush: "rgb(var(--blush) / <alpha-value>)",
        purple: "rgb(var(--purple) / <alpha-value>)",
        sky: "rgb(var(--sky) / <alpha-value>)",
        lavender: "rgb(var(--lavender) / <alpha-value>)",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      boxShadow: {
        primary: "0px 4px 4px 0px rgba(64, 161, 152, 0.25)",
      },
      keyframes: {
        "letmegrab-spin": {
          to: { transform: "rotate(360deg)" },
        },
        "letmegrab-spin-reverse": {
          to: { transform: "rotate(-360deg)" },
        },
        "letmegrab-pulse": {
          "0%, 100%": {
            opacity: "0.6",
            transform: "translate(-50%, -50%) scale(0.85)",
          },
          "50%": {
            opacity: "1",
            transform: "translate(-50%, -50%) scale(1.15)",
          },
        },
        "preloader-enter": {
          "0%": {
            opacity: "0",
            transform: "translateY(8px) scale(0.96)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0) scale(1)",
          },
        },
      },
      animation: {
        "letmegrab-spin": "letmegrab-spin 1s linear infinite",
        "letmegrab-spin-reverse": "letmegrab-spin-reverse 0.85s linear infinite",
        "letmegrab-pulse": "letmegrab-pulse 1.2s ease-in-out infinite",
        "preloader-enter": "preloader-enter 0.45s ease-out",
      },
    },
  },
  plugins: [
    tailwindcssAnimate,
  ],
};