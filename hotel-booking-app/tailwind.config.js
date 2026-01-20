/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary': '#d48c96',
        'primary-hover': '#c07a84',
        'primary-light': '#ffeef2',
        'rose-gold': '#b76e79',
        'rose-gold-hover': '#a05a65',
        'peach': '#ffdcb6',
        'peach-dark': '#d98f5e',
        'accent': '#f3e1d5',
        'secondary': '#8c7b75',
        'background-light': '#fff9fa',
        'background-dark': '#1f1a1c',
        'surface-light': '#ffffff',
        'surface-dark': '#2a2225',
        'surface-accent': '#fdf2f2',
        'text-main': '#4a3b3e',
        'text-light': '#f9f1f2',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Lato', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.75rem',
        'lg': '1rem',
        'xl': '1.5rem',
        '2xl': '2rem',
        '3xl': '2.5rem',
        'full': '9999px'
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(183, 110, 121, 0.08)',
        'glass': '0 8px 32px 0 rgba(183, 110, 121, 0.05)',
      }
    },
  },
  plugins: [],
}
