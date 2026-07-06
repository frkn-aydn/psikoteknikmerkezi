/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./js/**/*.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#f0f6fc",
          100: "#dceaf7",
          500: "#1e5a8a",
          600: "#164a72",
          700: "#123d5e",
          900: "#0c2a42",
        },
      },
      boxShadow: {
        soft: "0 1px 3px 0 rgb(15 23 42 / 0.06), 0 1px 2px -1px rgb(15 23 42 / 0.06)",
        card: "0 4px 24px -4px rgb(15 23 42 / 0.08)",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        canik: {
          primary: "#1e5a8a",
          "primary-content": "#ffffff",
          secondary: "#475569",
          "secondary-content": "#ffffff",
          accent: "#1e5a8a",
          "accent-content": "#ffffff",
          neutral: "#0f172a",
          "neutral-content": "#f8fafc",
          "base-100": "#ffffff",
          "base-200": "#f8fafc",
          "base-300": "#e2e8f0",
          "base-content": "#0f172a",
          info: "#1e5a8a",
          success: "#047857",
          warning: "#b45309",
          error: "#b91c1c",
        },
      },
    ],
  },
};
