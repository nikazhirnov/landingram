/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-dark': '#000000',
        'primary-light': '#F2F0FA',
        'electric-purple': '#8B5CF6',
        'scribble-red': '#FF3B30',
        'indicator-blue': '#4F46E5',
        'royal-gold': '#d4af37',
        'gold-glow': '#f4d03f',
        'night-green': '#0a2e1a',
        'deep-green': '#0f5132',
      },
      fontFamily: {
        'primary': ['Unbounded', 'Syne', 'Arial Black', 'sans-serif'],
        'secondary': ['Inter', 'Roboto', 'sans-serif'],
        'arabic': ['Amiri', 'serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(110deg, #FF4D00 0%, #FF0055 40%, #5D0085 100%)',
      },
    },
  },
  plugins: [],
}
