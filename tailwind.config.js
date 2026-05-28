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
    },
  },
  plugins: [],
};