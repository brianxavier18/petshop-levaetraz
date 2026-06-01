/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        petblue: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc8fc',
          400: '#38aef9',
          500: '#0ea5e9', // Primary pastel sky blue
          600: '#0284c7',
          700: '#0369a1',
        },
        petpink: {
          50: '#fdf2f8',
          100: '#fce7f3', // Sweet rose light
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6', // Cute rose accent
          500: '#ec4899',
          600: '#db2777',
        },
        petneutral: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          800: '#27272a',
          900: '#18181b',
        }
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'], // Arredondado e lúdico
        body: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
