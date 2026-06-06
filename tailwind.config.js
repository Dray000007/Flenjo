/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        // Deep navy palette
        navy: {
          950: '#060b18',
          900: '#0a1022',
          800: '#0f1a35',
          700: '#162040',
          600: '#1e2d55',
        },
        // Aurora accent
        aurora: {
          blue:  '#38bdf8',
          teal:  '#2dd4bf',
          cyan:  '#67e8f9',
          purple:'#a78bfa',
          green: '#4ade80',
        },
        // Glass surfaces
        glass: {
          light: 'rgba(255,255,255,0.06)',
          border:'rgba(255,255,255,0.10)',
          hover: 'rgba(255,255,255,0.09)',
        },
      },
      backgroundImage: {
        'aurora-gradient': 'linear-gradient(135deg, #38bdf820 0%, #2dd4bf15 50%, #a78bfa10 100%)',
        'card-gradient':   'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
        glow:  '0 0 24px rgba(56,189,248,0.2)',
        'glow-teal': '0 0 24px rgba(45,212,191,0.2)',
      },
      backdropBlur: {
        xs: '4px',
      },
      animation: {
        'fade-up':    'fadeUp 0.5s ease forwards',
        'fade-in':    'fadeIn 0.4s ease forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'float':      'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
