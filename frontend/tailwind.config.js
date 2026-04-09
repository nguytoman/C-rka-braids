/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pink: {
          primary: '#E6007E',
        },
        cream: '#EEEAE6',
        dark: '#1A1A1A',
      },
      fontFamily: {
        bebas: ['Fraunces', 'serif'],
        fraunces: ['Fraunces', 'serif'],
        dm: ['Quicksand', 'sans-serif'],
        script: ['"Dancing Script"', 'cursive'],
      },
    },
  },
  plugins: [],
}
