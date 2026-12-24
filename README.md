# 林威辰的個人網站 · Personal Website of Limerence LIN

[繁體中文](#繁體中文) · [English](#english)

## 繁體中文

林威辰（Limerence LIN）的個人網站，使用 Next.js、React、TypeScript 與 Tailwind CSS 製作，部署於 Vercel。

**線上版本：** https://my-website-sigma-gilt.vercel.app

### 頁面內容

- 個人名片：照片、姓名「林威辰(Limerence LIN)」、「在讀資訊與通訊學系」，以及打字機效果的自我介紹。
- Instagram 與 GitHub 連結按鈕。
- 「學業計畫書」彈出視窗：顯示 GitHub 統計圖與階段計畫。
- 專案快看：IoT 光敏監測系統（Arduino 與 C#）。
- 深色／淺色模式切換。

### 技術

- [Next.js](https://nextjs.org)（App Router）
- React
- TypeScript
- Tailwind CSS

### 本機開發

```bash
npm ci
npm run dev
```

開啟 [http://localhost:3000](http://localhost:3000)。

其他指令：

```bash
npm run build   # 建置
npm run start   # 啟動建置後的網站
npm run lint    # ESLint 檢查
```

### 主要檔案

- `app/page.tsx`：首頁內容與互動
- `app/layout.tsx`：頁面標題、描述與字型
- `app/globals.css`：全域樣式
- `public/me.jpg`：個人照片

## English

Personal website of 林威辰 (Limerence LIN), built with Next.js, React, TypeScript and Tailwind CSS, and deployed on Vercel.

**Live site:** https://my-website-sigma-gilt.vercel.app

### Page content

- Profile card: photo, the name "林威辰(Limerence LIN)", "在讀資訊與通訊學系" (student in the Department of Information and Communication), and a typewriter-style self-introduction.
- Instagram and GitHub link buttons.
- A "學業計畫書" (study plan) modal showing GitHub stats charts and milestone plans.
- Project preview: an IoT light-sensor monitoring system (Arduino and C#).
- Dark / light mode toggle.

### Stack

- [Next.js](https://nextjs.org) (App Router)
- React
- TypeScript
- Tailwind CSS

### Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other commands:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

### Main files

- `app/page.tsx`: homepage content and interactions
- `app/layout.tsx`: page title, description and fonts
- `app/globals.css`: global styles
- `public/me.jpg`: profile photo
