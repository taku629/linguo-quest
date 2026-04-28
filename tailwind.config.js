/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        luna: { DEFAULT: '#7C3AED', light: '#C4B5FD', dark: '#4C1D95' },
        ryuu: { DEFAULT: '#0891B2', light: '#A5F3FC', dark: '#164E63' },
        hana: { DEFAULT: '#D97706', light: '#FDE68A', dark: '#78350F' },
        pika: { DEFAULT: '#DB2777', light: '#FBCFE8', dark: '#831843' },
        atlas: { DEFAULT: '#059669', light: '#A7F3D0', dark: '#064E3B' },
        stella: { DEFAULT: '#F59E0B', light: '#FEF3C7', dark: '#78350F' },
        mochi: { DEFAULT: '#6EE7B7', light: '#D1FAE5', dark: '#064E3B' },
      },
      keyframes: {
        'bounce-in': {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '70%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'shake': {
          '0%,100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-8px)' },
          '40%': { transform: 'translateX(8px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
        'pop': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
        'float': {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'star-burst': {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'scale(2) rotate(45deg)', opacity: '0' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'xp-fill': {
          '0%': { width: '0%' },
          '100%': { width: 'var(--xp-width)' },
        },
        'countdown': {
          '0%': { width: '100%' },
          '100%': { width: '0%' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-once': {
          '0%,100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.06)' },
        },
      },
      animation: {
        'bounce-in': 'bounce-in 0.4s ease-out forwards',
        'shake': 'shake 0.4s ease-in-out',
        'pop': 'pop 0.2s ease-in-out',
        'float': 'float 3s ease-in-out infinite',
        'star-burst': 'star-burst 0.6s ease-out forwards',
        'slide-up': 'slide-up 0.3s ease-out forwards',
        'xp-fill': 'xp-fill 1s ease-out forwards',
        'countdown': 'countdown 1.5s linear forwards',
        'fade-in': 'fade-in 0.2s ease-out forwards',
        'pulse-once': 'pulse-once 0.6s ease-in-out',
      },
    },
  },
  plugins: [],
}
