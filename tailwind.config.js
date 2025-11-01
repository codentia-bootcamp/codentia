/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Verify this path matches your project structure
    "./public/index.html",
  ],
  theme: {
    extend: {
      // Define custom keyframes
      keyframes: {
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-up-delayed': {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(20px)' },
        },
        'gradient': {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
          '100%': { 'background-position': '0% 50%' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.5' },
        },
      },
      // Map keyframes to animation utility classes
      animation: {
        'fade-in-up': 'fade-in-up 1s ease-out',
        'fade-in-up-delayed': 'fade-in-up-delayed 1s ease-out 0.2s both',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float-delayed 6s ease-in-out infinite',
        'gradient': 'gradient 3s ease infinite',
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
      },
      // Define the custom background utility
      backgroundImage: {
        'grid-pattern': `linear-gradient(rgba(124, 58, 237, 0.1) 1px, transparent 1px), 
                         linear-gradient(90deg, rgba(124, 58, 237, 0.1) 1px, transparent 1px)`,
      },
      backgroundSize: {
        '50': '50px 50px', // Custom size for the pattern
      },
    },
  },
  plugins: [],
}