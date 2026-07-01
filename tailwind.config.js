/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef6fb',
          100: '#d4e8f5',
          200: '#b0d5ed',
          300: '#7abbe1',
          400: '#3d9ad0',
          500: '#1a7db9',
          600: '#0e649d',
          700: '#0d517f',
          800: '#0f4569',
          900: '#0a1f3d',
          950: '#06152a',
        },
        teal: {
          50: '#edf8f7',
          100: '#cceae8',
          200: '#9bd8d4',
          300: '#62bfb9',
          400: '#36a69e',
          500: '#1d8b84',
          600: '#156f6b',
          700: '#155957',
          800: '#154847',
          900: '#0b2f2f',
          950: '#061a1b',
        },
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-down': 'slideDown 0.3s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}
