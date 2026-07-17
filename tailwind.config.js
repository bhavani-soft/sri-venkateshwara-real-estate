module.exports = {
  /** @type {import('tailwindcss').Config} */
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#0D5C4A',
          DEFAULT: '#062C22',
          dark: '#031712',
        },
        accent: {
          light: '#DFD3C3',
          DEFAULT: '#C5A880',
          dark: '#9A7E56',
        },
        gold: {
          light: '#F3E5AB',
          DEFAULT: '#D4AF37',
          dark: '#AA841C',
        },
        secondary: {
          light: '#FFFFFF',
          DEFAULT: '#FAF9F6',
          dark: '#F0EDE6',
        },
        dark: {
          DEFAULT: '#111A16',
          light: '#23332C',
        },
        teal: {
          DEFAULT: '#0B4D3E',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        heading: ['Plus Jakarta Sans', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
        elegant: ['Cormorant Garamond', 'serif'],
        barlow: ['Plus Jakarta Sans', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(6,44,34,0.9) 0%, rgba(3,23,18,0.8) 100%)',
        'card-gradient': 'linear-gradient(to top, rgba(17,26,22,0.9) 0%, transparent 60%)',
        'section-gradient': 'linear-gradient(135deg, #062C22 0%, #0D5C4A 100%)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0,0,0,0.12)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.2)',
        'nav': '0 2px 20px rgba(0,0,0,0.15)',
        'btn': '0 4px 15px rgba(227,125,50,0.4)',
      },
    },
  },
  plugins: [],
};
