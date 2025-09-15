/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'forest-green': '#1a2e1f',
        'cream': '#F1E7D3',
        'warm-beige': '#D4C4A8',
        'dark-orange': '#8B4513',
        'burnt-sienna': '#A0522D',
        'teal-green': '#2F4F4F',
        'dark-teal': '#1B3A3A',
        'sage-teal': '#4A6B6B',
        'deep-brown': '#1a1a1a',
        'dark-gray': '#0f0f0f',
        'glass': 'rgba(255, 255, 255, 0.1)',
        'glass-dark': 'rgba(0, 0, 0, 0.2)',
        'accent-green': '#2D4A32',
        'accent-forest': '#1a2e1f',
        'accent-sage': '#4A6741',
        'accent-moss': '#3F5744',
        'accent-orange': '#8B4513',
        'accent-teal': '#2F4F4F',
        'accent-warm': '#D4C4A8',
        'light-beige': '#F5F1E8',
        'soft-beige': '#F0EBE3',
        'orange-red': '#FF6B35',
        'mustard': '#FFD23F',
      },
      fontFamily: {
        'heading': ['"Poppins"', 'sans-serif'],
        'body': ['"Source Sans Pro"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}