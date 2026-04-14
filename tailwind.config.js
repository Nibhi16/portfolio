/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f0f13',
        mist: '#f2f1ee',
        clay: '#d8c9ba',
        pine: '#1f4d43',
        plum: '#554064',
        accent: '#b86a41',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        float: '0 20px 40px -24px rgba(15, 15, 19, 0.4)',
      },
    },
  },
  plugins: [],
}

