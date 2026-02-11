/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        tomato: {
          50: "#fef2f2",
          500: "#ef4444",
          600: "#dc2626",
        },
        leaf: {
          500: "#22c55e",
        },
      },
    },
  },
  plugins: [],
};
