/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './public/index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Custom two-color palette
        primary: {
          50: '#f0f9fa',
          100: '#ccf2f4',
          200: '#99e5e9',
          300: '#66d8de',
          400: '#33cbd3',
          500: '#075056', // Main primary color
          600: '#064045',
          700: '#053034',
          800: '#042023',
          900: '#031012',
        },
        secondary: {
          50: '#f0f1f2',
          100: '#d9dde0',
          200: '#b3bbc1',
          300: '#8d99a2',
          400: '#677783',
          500: '#16232', // Main secondary color
          600: '#121c1f',
          700: '#0e1517',
          800: '#0a0e0f',
          900: '#060707',
        },
        // Dark theme using the two colors
        dark: {
          900: '#060707', // Darkest shade of secondary
          800: '#0a0e0f',
          700: '#0e1517',
          600: '#121c1f',
          500: '#16232', // Base secondary
        },
        // Light theme colors
        light: {
          50: '#ffffff',
          100: '#f8fafc',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
        // Accent colors derived from the two main colors
        accent: {
          light: '#33cbd3', // Light shade of primary
          main: '#075056', // Main primary
          dark: '#053034', // Dark shade of primary
        },
        // Genre-specific colors using the palette
        edm: '#075056',
        house: '#33cbd3',
        techno: '#16232',
        hiphop: '#075056',
        trap: '#33cbd3',
        drumandbass: '#16232',
        reggaeton: '#075056',
        afrobeat: '#33cbd3',
        lofi: '#16232',
        experimental: '#075056',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'],
        mono: ['JetBrains Mono', 'Fira Code', 'Monaco', 'Consolas', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'neon-glow': 'linear-gradient(45deg, #ff0080, #00ffff, #8b5cf6)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #ff0080, 0 0 10px #ff0080, 0 0 15px #ff0080' },
          '100%': { boxShadow: '0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 30px #00ffff' },
        },
      },
    },
  },
  plugins: [],
};