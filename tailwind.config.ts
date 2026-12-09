import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        'xs': '375px', // Extra small screens like iPhone SE
        'nav': '1440px', // Show the full horizontal menu only once it can use the full container width
      },
      colors: {
        // Theme-aware semantic tokens (dark default, light via html.light)
        base: {
          DEFAULT: 'rgb(var(--c-bg) / <alpha-value>)',
          2: 'rgb(var(--c-bg2) / <alpha-value>)',
        },
        panel: {
          DEFAULT: 'rgb(var(--c-panel) / <alpha-value>)',
          2: 'rgb(var(--c-panel2) / <alpha-value>)',
        },
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        copper: {
          DEFAULT: 'rgb(var(--c-copper) / <alpha-value>)',
          2: 'rgb(var(--c-copper2) / <alpha-value>)',
        },
        electric: 'rgb(var(--c-electric) / <alpha-value>)',
        hazard: 'rgb(var(--c-hazard) / <alpha-value>)',
        ok: '#5fe0a0',
        // Legacy alias scales kept in sync with the new brand palette
        primary: {
          50: '#fdf5ec',
          100: '#fae6cd',
          200: '#f4c896',
          300: '#eeab62',
          400: '#f0a542',
          500: '#d9822b',
          600: '#b86a20',
          700: '#93531a',
          800: '#713f15',
          900: '#4e2b0f',
        },
        volt: {
          300: '#ffe066',
          400: '#ffd93d',
          500: '#ffd400',
          600: '#d9b400',
          700: '#b39500',
        },
        dark: {
          500: '#28374d',
          600: '#1a2638',
          700: '#121b2b',
          800: '#0d1420',
          900: '#0a0f18',
        },
      },
      fontFamily: {
        display: ['var(--font-oswald)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-plex-mono)', 'ui-monospace', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
