import type { Config } from "tailwindcss";

const config: Config = {
  // 💡 關鍵：這行讓你的太陽/月亮按鈕能透過 class 控制暗黑模式
  darkMode: 'class', 
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}", // 確保包含 app 目錄
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;