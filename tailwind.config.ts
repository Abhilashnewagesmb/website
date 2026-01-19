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
        primary: "#00d9ff",
        secondary: "#0a0e1f",
        accent: "#00ff41",
        dark: "#050812",
        neon: "#6f00ff",
      },
      backgroundImage: {
        "gradient-dark": "linear-gradient(135deg, #0a0e1f 0%, #1a0a3e 25%, #0f1a2e 50%, #1a0a3e 75%, #050812 100%)",
        "gradient-accent": "linear-gradient(135deg, #00d9ff 0%, #00ff41 100%)",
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
