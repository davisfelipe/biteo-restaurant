import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Tokens compartidos con landing
        bg: '#FFFFFF',
        'bg-secondary': '#F4F6F8',
        'bg-dark': '#0D1117',
        accent: '#00DDBB',
        'accent-text': '#007A6A',
        'accent-bright': '#00FFCC',
        'accent-dim': 'rgba(0, 221, 187, 0.12)',
        'accent-border': 'rgba(0, 221, 187, 0.35)',
        surface: '#FFFFFF',
        'surface-hover': '#F9FAFB',
        muted: '#4B5563',
        border: '#E5E7EB',
        'text-primary': '#111827',
        // Tokens propios del backoffice (dark-first)
        'surface-dark': '#161B22',
        'border-dark': 'rgba(255, 255, 255, 0.08)',
        'text-on-dark': '#E6EDF3',
        'muted-on-dark': '#8B949E',
      },
      fontFamily: {
        outfit: ['var(--font-outfit)', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        'logo-wave': 'logoWave 2.5s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'spin-slow': 'spin 1.2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        logoWave: {
          '0%': { opacity: '0.7', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(2.8)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
