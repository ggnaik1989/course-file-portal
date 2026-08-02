import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep blue — primary anchor color
        blue: {
          50: "#EAF0F8",
          100: "#CBD9EC",
          200: "#9CB4D6",
          300: "#6D8FC0",
          400: "#3F6AA9",
          500: "#1F4A85",
          600: "#153862",
          700: "#0F2C4E",
          800: "#0B2545", // brand primary
          900: "#071A33",
        },
        // Warm chestnut brown — secondary/accent
        brown: {
          50: "#F5EDE6",
          100: "#E6D2C0",
          200: "#D2AE8B",
          300: "#B98A5D",
          400: "#996B3F",
          500: "#7A4E2D", // brand accent
          600: "#653F24",
          700: "#4F311C",
          800: "#3A2414",
          900: "#26170D",
        },
        ink: "#0A1930", // near-black derived from navy, for body text
        paper: "#FFFFFF",
        offwhite: "#F7F5F2",
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
      },
      fontWeight: {
        body: "400",
        medium: "500",
        display: "700",
      },
      letterSpacing: {
        eyebrow: "0.28em",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2%, -4%)" },
          "20%": { transform: "translate(-6%, 2%)" },
          "30%": { transform: "translate(4%, -6%)" },
          "40%": { transform: "translate(-4%, 6%)" },
          "50%": { transform: "translate(-2%, 4%)" },
          "60%": { transform: "translate(6%, 0)" },
          "70%": { transform: "translate(0, 6%)" },
          "80%": { transform: "translate(-4%, 0)" },
          "90%": { transform: "translate(4%, 2%)" },
        },
      },
      animation: {
        grain: "grain 8s steps(10) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
