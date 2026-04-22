/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#07070F',
        surface: '#0E0E1A',
        border: '#1C1C2E',
        neon: '#6C63FF',
        cyan: '#00F5FF',
        pink: '#FF2D78',
        gold: '#FFD700',
        white: '#F0F0FF',
        muted: '#6B6B8A',
        glass: 'rgba(255,255,255,0.04)',
      },
      fontFamily: {
        space: ['"Space Grotesk"', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        'mono-space': ['"Space Mono"', 'monospace'],
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'marquee-fast': 'marquee 25s linear infinite',
        'spin-slow': 'spin 120s linear infinite',
        'spin-reverse': 'spin-reverse 80s linear infinite',
        'float-up': 'float-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        'float-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
