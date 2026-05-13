/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /** 세짐 마케팅 안내 페이지 전용 포인트 (#7b2cbf) */
        segym: {
          DEFAULT: '#7b2cbf',
          dark: '#5b21a6',
          deeper: '#4c1899',
          muted: '#f3e8ff',
          surface: '#faf5ff',
        },
        brand: {
          teal: '#39A67C',
          'teal-dark': '#2d8560',
          'teal-muted': '#E6F5EF',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Noto Sans KR',
          'system-ui',
          'sans-serif',
        ],
        display: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Noto Sans KR', 'sans-serif'],
      },
      boxShadow: {
        lift: '0 18px 45px -18px rgba(91, 33, 166, 0.35)',
        sheet: '0 1px 0 rgba(15, 23, 42, 0.06), 0 12px 40px -24px rgba(15, 23, 42, 0.12)',
      },
    },
  },
  plugins: [],
}
