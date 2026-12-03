/** Craféx look-and-feel tokens. Colours and type sizes live here and in src/index.css only. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#F8F7FC', deep: '#EEEBF6' },
        ink: { DEFAULT: '#1B1022', soft: '#2B1C36', mute: '#5A5066' },
        purple: { DEFAULT: '#643D91', deep: '#4E2E74' },
        lilac: '#D9CCF0',
        sun: '#FFC629',
      },
      fontFamily: {
        sans: ['"Mona Sans Variable"', '"Mona Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '92rem',
        read: '38rem',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
