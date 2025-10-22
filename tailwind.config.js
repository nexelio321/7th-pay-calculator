/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Poppins"', '"Inter"', 'sans-serif'],
      },
      colors: {
        primary: '#0b65ff',
        secondary: '#5f2cff',
        accent: '#13c2ff',
        dark: '#0a1f44',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(11,101,255,0.95), rgba(95,44,255,0.85))',
        'section-gradient': 'linear-gradient(120deg, rgba(19,194,255,0.15), rgba(95,44,255,0.1))',
      },
    },
  },
  plugins: [],
};
