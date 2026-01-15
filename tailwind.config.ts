import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#a855f7",
        secondary: "#0a0e27",
        accent: "#ff006e",
        dark: "#050812",
        neon: "#39ff14",
      },
      backgroundImage: {
        "gradient-dark": "linear-gradient(135deg, #050812 0%, #0a0e27 100%)",
        "gradient-accent": "linear-gradient(135deg, #a855f7 0%, #ff006e 100%)",
      },
      animation: {
        "float": "float 3s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0, 102, 255, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(0, 102, 255, 0.6)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
