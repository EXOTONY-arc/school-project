/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#070a18',
        surface: '#0b1024',
        raised: '#111a38',
        line: '#263665',
        fg: '#edf5ff',
        muted: '#94a6d4',
        accent: '#18aaff',
        heart: '#cf46ff',
      },
      fontFamily: {
        display: ['"Segoe UI"', '"Trebuchet MS"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Segoe UI"', 'Arial', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
