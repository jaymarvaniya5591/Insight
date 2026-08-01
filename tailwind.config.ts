import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette pulled from the hero image: warm taupe-grey, dusty blue, walnut.
        taupe: {
          50: "#f5f3ef",
          100: "#ece9e3",
          200: "#dcd7cd",
          300: "#c3bcae",
          400: "#a39b8b",
          500: "#847c6d",
          600: "#645d51",
          700: "#4a453c",
          800: "#33302a",
        },
        mist: {
          50: "#f0f4f7",
          100: "#e0e9ef",
          200: "#cddae4",
          300: "#a9c2d3",
          400: "#86a6bd",
          500: "#6489a3",
        },
        walnut: {
          300: "#b08b6f",
          400: "#8a5c3d",
          500: "#6e4a30",
        },
        ink: {
          DEFAULT: "#33302a",
          soft: "#5a544a",
          muted: "#8a8378",
        },
        cream: "#efece6",
      },
      fontFamily: {
        display: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        soft: "0 18px 50px -20px rgba(51, 48, 42, 0.22)",
        glass: "0 8px 32px -12px rgba(51, 48, 42, 0.20)",
        lift: "0 30px 60px -30px rgba(51, 48, 42, 0.40)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "cue-bob": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.7" },
          "50%": { transform: "translateY(6px)", opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "cue-bob": "cue-bob 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
