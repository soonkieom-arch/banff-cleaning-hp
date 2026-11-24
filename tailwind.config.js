/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        banff: {
          navy: '#0B3259',     // 메인 (Deep Alpine Navy)
          sky: '#1282C4',      // 포인트 (Glacier Sky Blue)
          mint: '#9CE0E4',     // 브랜드 배경 (Banff Aqua Mint)
          ice: '#F0FAFB',      // 서브 배경 (Soft Ice Tint)
          coral: '#E26D3B',    // 전환 강조 (Warm Coral Amber)
        },
      },
      fontFamily: {
        sans: ['"Pretendard Variable"', 'Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}