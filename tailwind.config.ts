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
        primary: "#6d28d9",
        secondary: "#1e293b",
        accent: "#ec4899",
        dark: "#0f172a",
        neon: "#10b981",
      },
      backgroundImage: {
        "gradient-dark": "linear-gradient(180deg, #0f172a 0%, #1a1f35 30%, #2d1b4e 70%, #1a0f3e 100%)",
        "gradient-accent": "linear-gradient(135deg, #6d28d9 0%, #ec4899 50%, #10b981 100%)",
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
