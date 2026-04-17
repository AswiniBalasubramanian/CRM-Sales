/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif']
      },
      colors: {
        brand: {
          50: '#EBF2FF',
          100: '#D6E4FF',
          200: '#A8C5FF',
          300: '#6BA0FF',
          400: '#3F82FF',
          500: '#0F62FE',
          600: '#0B4CC4',
          700: '#08388F',
          800: '#062766',
          900: '#041A44'
        },
        cyan: {
          300: '#5AD6F5',
          400: '#1ABBE2',
          500: '#00A3C7'
        },
        ink: {
          50: '#F5F6FA',
          100: '#E9EBF3',
          200: '#CFD3E3',
          300: '#A7ADC2',
          400: '#6F7593',
          500: '#3E4465',
          600: '#272B4A',
          700: '#1A1D3A',
          800: '#141732',
          900: '#111434'
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F7F8FC',
          subtle: '#F0F2F8'
        },
        success: { 50: '#E9F8EF', 500: '#1DB767', 600: '#17955A' },
        warning: { 50: '#FFF5E0', 500: '#F5A524', 600: '#D48806' },
        danger:  { 50: '#FFECEC', 500: '#F5425A', 600: '#D93049' },
        info:    { 50: '#E8F0FF', 500: '#3F82FF', 600: '#1A5CF5' }
      },
      boxShadow: {
        card: '0 1px 2px rgba(17,20,52,0.04), 0 1px 3px rgba(17,20,52,0.06)',
        pop:  '0 10px 30px rgba(17,20,52,0.08), 0 4px 10px rgba(17,20,52,0.06)',
        modal:'0 24px 60px rgba(17,20,52,0.18), 0 8px 24px rgba(17,20,52,0.10)',
        inner1: 'inset 0 0 0 1px rgba(17,20,52,0.06)'
      },
      borderRadius: {
        xl: '12px',
        '2xl': '16px',
        '3xl': '20px'
      },
      backgroundImage: {
        'brand-hero': 'linear-gradient(135deg, #0F62FE 0%, #1ABBE2 100%)',
        'soft-hero':  'linear-gradient(135deg, #EBF2FF 0%, #E7F8FC 100%)',
        'dark-card':  'linear-gradient(135deg, #111434 0%, #1A1D3A 100%)'
      },
      fontSize: {
        'display-lg': ['44px', { lineHeight: '52px', letterSpacing: '-0.02em', fontWeight: 700 }],
        'display':    ['36px', { lineHeight: '44px', letterSpacing: '-0.02em', fontWeight: 700 }],
        'h1':         ['28px', { lineHeight: '36px', letterSpacing: '-0.01em', fontWeight: 700 }],
        'h2':         ['22px', { lineHeight: '30px', letterSpacing: '-0.01em', fontWeight: 600 }],
        'h3':         ['18px', { lineHeight: '26px', letterSpacing: '-0.005em', fontWeight: 600 }],
        'body':       ['14px', { lineHeight: '22px', fontWeight: 400 }],
        'body-sm':    ['13px', { lineHeight: '20px', fontWeight: 400 }],
        'caption':    ['12px', { lineHeight: '16px', fontWeight: 500, letterSpacing: '0.02em' }],
        'micro':      ['11px', { lineHeight: '14px', fontWeight: 600, letterSpacing: '0.08em' }]
      }
    }
  },
  plugins: []
}
