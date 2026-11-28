/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FBF7EC",
        ink: "#1E2A4A",
        inksoft: "#46557A",
        marker: "#FFD23F",
        coral: "#E4572E",
        mint: "#2EC4B6",
        sky: "#4EA8DE",
        grape: "#7B5EA7",
        line: "#E4DCC4",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Manrope", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        card: "0 2px 0 #1E2A4A, 0 10px 24px rgba(30,42,74,0.08)",
        pop: "4px 4px 0 #1E2A4A",
      },
    },
  },
  plugins: [],
};
