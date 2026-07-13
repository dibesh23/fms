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
        primary: "#0F5132",
        accent: "#22C55E",
        danger: "#EF4444",
        background: "#F8FAFC",
        "text-dark": "#111827",
        "text-muted": "#4B5563",
      },
    },
  },
  plugins: [],
};
export default config;
