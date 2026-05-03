/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#0b2545',
          950: '#061a33',
        },
        crimson: {
          400: '#e05a5a',
          500: '#c0392b',
          600: '#a93226',
        },
        gold: {
          400: '#d4a843',
          500: '#c49a2e',
        },
        'off-white': '#f8faff',
      },
      fontFamily: {
        heading: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'monospace'],
      },
      fontWeight: {
        '400': '400',
        '500': '500',
        '600': '600',
        '700': '700',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-in': 'slideIn 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0b2545 0%, #134074 50%, #1a5276 100%)',
        'card-gradient': 'linear-gradient(145deg, #ffffff 0%, #f8faff 100%)',
        'navy-gradient': 'linear-gradient(180deg, #0b2545 0%, #134074 100%)',
        'red-accent': 'linear-gradient(90deg, #c0392b 0%, #e05a5a 100%)',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(11, 37, 69, 0.08)',
        'card-hover': '0 12px 40px rgba(11, 37, 69, 0.16)',
        'cta': '0 8px 32px rgba(192, 57, 43, 0.30)',
        'nav': '0 2px 20px rgba(11, 37, 69, 0.10)',
      },
    },
  },
  plugins: [],
}
