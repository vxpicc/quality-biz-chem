import type { Config } from 'tailwindcss'

/**
 * Quality Biz Chem design system.
 * Palette: deep navy (corporate trust) + refined teal + botanical green (agro)
 * + champagne gold (awards), on warm ivory/ink neutrals. No neon, no glow.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1A2F',
          950: '#060f1c',
          900: '#0A1A2F',
          800: '#102844',
          700: '#16395E',
          600: '#1E4A78',
          500: '#2C5E92',
        },
        teal: {
          DEFAULT: '#0E7C7B',
          700: '#0A5F5E',
          600: '#0E7C7B',
          500: '#149693',
          400: '#3FB0AC',
        },
        leaf: {
          DEFAULT: '#1F5C3A',
          800: '#143F28',
          700: '#1F5C3A',
          600: '#2E7D52',
          500: '#3C9968',
        },
        gold: {
          DEFAULT: '#B68A3E',
          600: '#A2762E',
          500: '#B68A3E',
          400: '#C9A24B',
          300: '#DCBE78',
        },
        ink: {
          DEFAULT: '#14202B',
          900: '#14202B',
          700: '#2B3947',
          500: '#5B6B78',
          400: '#7C8A96',
        },
        paper: {
          DEFAULT: '#FBFAF6',
          100: '#FBFAF6',
          200: '#F4F1E8',
          300: '#ECE7DA',
          400: '#E0D9C7',
        },
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', '"Times New Roman"', 'serif'],
        editorial: ['var(--font-newsreader)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        eyebrow: '0.22em',
        wide2: '0.16em',
      },
      maxWidth: {
        edge: '1320px',
        prose2: '68ch',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        soft: '0 24px 60px -28px rgba(10, 26, 47, 0.28)',
        lift: '0 40px 90px -36px rgba(10, 26, 47, 0.45)',
        inset: 'inset 0 1px 1px rgba(255,255,255,0.55)',
        'inset-dark': 'inset 0 1px 1px rgba(255,255,255,0.08)',
      },
      transitionTimingFunction: {
        lux: 'cubic-bezier(0.32, 0.72, 0, 1)',
        smooth: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.32,0.72,0,1) both',
        shimmer: 'shimmer 2.4s linear infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
        'pulse-ring': 'pulse-ring 2.6s cubic-bezier(0.32,0.72,0,1) infinite',
      },
    },
  },
  plugins: [],
}

export default config
