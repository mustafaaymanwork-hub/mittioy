/** Tailwind config for Mittioy — mirrors the dev config inside src/index.html */
module.exports = {
  content: ['./src/index.html'],
  theme: {
    extend: {
      colors: {
        blush: { 50: '#FDF2F8', 100: '#FCE7F3', 200: '#FBCFE8', 300: '#F9A8D4', 400: '#F472B6', 500: '#EC4899', 600: '#DB2777' },
        aqua: { 50: '#F0F9FF', 100: '#E0F2FE', 200: '#BAE6FD', 400: '#38BDF8', 600: '#0284C7', 700: '#0369A1' },
        ink: { DEFAULT: '#1E293B', soft: '#475569', mute: '#64748B' },
      },
      fontFamily: {
        display: ['Nunito', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(30, 41, 59, 0.18)',
        pink: '0 14px 34px -14px rgba(244, 114, 182, 0.65)',
        aqua: '0 14px 34px -14px rgba(2, 132, 199, 0.55)',
      },
    },
  },
};
