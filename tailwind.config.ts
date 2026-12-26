import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { snow: "#FAFAF8", night: "#121212", mist: "#E9E9E5", flame: "#FF4D14" },
    fontFamily: { sans: ["var(--sans)", "sans-serif"], display: ["var(--display)", "sans-serif"] },
  } },
} satisfies Config;
