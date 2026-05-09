/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Based on the deep navy/black backgrounds in your Figma design
        brand: {
          dark: "#0B1221",
          navy: "#1a2238",
          blue: "#2563eb",
          accent: "#3b82f6",
        },
      },
      animation: {
        // Adds a smooth fade-in for page transitions
        fadeIn: 'fadeIn 0.5s ease-in-out forwards',
        slideUp: 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}