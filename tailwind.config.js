/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#B9FF66",
        dark: "#191A23",
        light: "#EFEFEF",
        black: "#000000",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      fontSize: {
        "h1": "2.5rem",
        "h2": "2rem",
        "h3": "1.5rem",
        "h4": "1.25rem",
        "h5": "1.125rem",
        "h6": "1rem",
        "body": "1rem",
        "button": "1rem",
      },
      fontWeight: {
        thin: "100",
        extralight: "200",
        light: "300",
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
        black: "900",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      lineHeight: {
        tight: "1.2",
        normal: "1.5",
        relaxed: "1.6",
      },
    },
  },
  plugins: [],
};

