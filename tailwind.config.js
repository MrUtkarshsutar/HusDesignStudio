/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F4EFE8',
        surface: '#EAE3D8',
        ink: '#21201E',
        graphite: '#2F2D2A',
        muted: '#6C655D',
        hairline: '#D8D0C4',
        walnut: '#5C4231',
        amber: '#C68B45',
        void: '#0B0A09',
        night: '#12100E',
        panel: '#1A1714',
        ivory: '#F4EFE6',
        sand: '#C8BBA8',
        gold: '#C9A36A',
        line: '#2C2824',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Instrument Serif"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.18em',
        wideui: '0.14em',
      },
    },
  },
  plugins: [],
};
