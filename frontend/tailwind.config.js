/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-primary': '#0B0F1A',
        'dark-secondary': '#111827',
        'dark-card': '#0F172A',
        'neon-teal': '#14F1D9',
        'teal-glow': '#00D4FF',
        'text-primary': '#F9FAFB',
        'text-secondary': '#9CA3AF',
      },
      boxShadow: {
        'neon-glow': '0 0 20px rgba(20, 241, 217, 0.5)',
        'neon-glow-lg': '0 0 30px rgba(20, 241, 217, 0.7)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'glow-pulse': 'glowPulse 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glowPulse: {
          '0%': { boxShadow: '0 0 20px rgba(20, 241, 217, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(20, 241, 217, 0.8)' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-10px,0)' },
        },
      },
    },
  },
  plugins: [],
}

