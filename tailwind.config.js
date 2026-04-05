/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors - Calm, Healing Sage
        sage: {
          50: '#F0F5F0',
          100: '#D4E4D4',
          200: '#A8C9A8',
          300: '#7FA87F', // Primary - Soft Sage
          400: '#6B8F6B',
          500: '#5A7A5A',
          600: '#4A6A4A',
          700: '#3A5A3A',
        },
        // Warm Coral - Accent, Hope, Feminine
        coral: {
          50: '#FDF5F0',
          100: '#F9E8DC',
          200: '#F2D0B8',
          300: '#E8A87C', // Primary - Warm Coral
          400: '#D4895F',
          500: '#C06A42',
        },
        // Deep Plum - Grounded, Sophisticated
        plum: {
          50: '#F5F3F6',
          100: '#E8E3EB',
          200: '#D4C8D9',
          300: '#B8A5C1',
          400: '#9C82A9',
          500: '#7F6791',
          600: '#5B4B6F', // Primary - Deep Plum
          700: '#4A3D5A',
          800: '#3D3244', // Dark text
          900: '#2A2230',
        },
        // Background Colors
        cream: '#FDF8F3',        // Main background
        blush: '#F5D5C8',        // Soft blush
        mint: '#C5DED6',         // Muted mint - success
        lavender: '#DDD6E8',     // Soft lavender
        sand: '#E8DDD0',         // Warm sand - borders
        sageTint: '#E8F0E8',     // Sage tint background
        coralTint: '#FDF0EA',    // Coral tint background
        lavenderTint: '#EEEAF2', // Lavender tint background

        // Text Colors
        'text-heading': '#3D3244',  // Deep plum
        'text-body': '#5B4B6F',     // Mid plum
        'text-muted': '#8A8490',    // Soft gray
        'text-light': '#A8A0B0',    // Lighter muted

        // Semantic Colors
        success: '#C5DED6',
        'success-dark': '#3D6B4F',
        warning: '#F5D9A8',
        error: '#E8B4B4',

        // Surface Colors
        'surface-white': '#FFFFFF',
        'surface-cream': '#FDF8F3',

        // Border Colors
        'border-soft': 'rgba(232, 221, 208, 0.5)',
        'border-medium': '#E8DDD0',
        'border-sage': 'rgba(127, 168, 127, 0.3)',

        // Brand Colors for compatibility
        primary: '#7FA87F',
        secondary: '#5B4B6F',
        accent: '#E8A87C',
        'brand-light': '#E8F0E8',
      },
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Nunito', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Nunito', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h2': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'h3': ['1.75rem', { lineHeight: '1.3' }],
        'body-lg': ['1.125rem', { lineHeight: '1.8' }],
        'body': ['1rem', { lineHeight: '1.7' }],
        'caption': ['0.875rem', { lineHeight: '1.6' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(61, 50, 68, 0.06)',
        'card': '0 4px 24px rgba(61, 50, 68, 0.08)',
        'card-hover': '0 20px 60px rgba(61, 50, 68, 0.12)',
        'sage': '0 4px 16px rgba(127, 168, 127, 0.3)',
        'sage-lg': '0 8px 32px rgba(127, 168, 127, 0.35)',
        'coral': '0 4px 16px rgba(232, 168, 124, 0.3)',
        'coral-lg': '0 8px 32px rgba(232, 168, 124, 0.35)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-slower': 'float 10s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'draw-line': 'drawLine 1s ease-out forwards',
        'count-up': 'countUp 1s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'bounce-soft': 'bounceSoft 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        drawLine: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      transitionTimingFunction: {
        'bounce-out': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}
