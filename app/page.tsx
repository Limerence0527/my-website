'use client';

import { useState } from 'react';

export default function Home() {
  const [isDevMode, setIsDevMode] = useState(false);

  // 💡 未來你只需要改這裡的資料，網頁就會自動更新
  const profile = {
    name: "王小明 (你的名字)",
    title: isDevMode ? "Junior Web Developer / Hardware Enthusiast" : "資工系轉考生 / 科技創作者",
    bio: "我對程式開發充滿熱忱，目前專注於 Next.js 與硬體監測技術。這是我為了展現技術實力而親手打造的數位空間。",
    links: [
      { name: "Instagram", url: "你的IG網址", color: "from-purple-500 to-pink-500" },
      { name: "GitHub", url: "你的GitHub網址", color: "from-gray-700 to-gray-900" },
      { name: "學業計畫書", url: "#", color: "from-blue-500 to-cyan-500" },
    ]
  };

  return (
    <main className={`min-h-screen flex flex-col transition-all duration-700 ${isDevMode ? 'bg-black text-green-400 font-mono' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* 背景裝飾 */}
      <div className={`fixed inset-0 opacity-20 pointer-events-none ${isDevMode ? 'bg-[url("https://www.transparenttextures.com/patterns/carbon-fibre.png")]' : 'bg-[radial-gradient(circle_at_50%_50%,_rgba(200,200,200,0.2)_0%,_transparent_50%)]'}`}></div>

      {/* 導覽列 */}
      <nav className="fixed top-0 w-full p-6 flex justify-between items-center z-50 backdrop-blur-md">
        <div className="font-bold tracking-tighter text-xl">PORTFOLIO.</div>
        <button 
          onClick={() => setIsDevMode(!isDevMode)}
          className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${isDevMode ? 'border-green-400 hover:bg-green-400 hover:text-black' : 'border-slate-900 hover:bg-slate-900 hover:text-white'}`}
        >
          {isDevMode ? "切換至一般模式" : "啟動開發者模式"}
        </button>
      </nav>

      {/* 第一屏：個人名片 (Hero Section) */}
      <section className="min-h-screen flex items-center justify-center p-6">
        <div className={`relative z-10 p-12 rounded-[2rem] shadow-2xl transition-all duration-500 max-w-2xl w-full ${isDevMode ? 'bg-slate-900/80 border border-green-500/30' : 'bg-white border border-slate-100'}`}>
          
          <div className="flex flex-col items-center text-center">
            {/* 大頭照區域 */}
            <div className={`w-32 h-32 rounded-full mb-6 flex items-center justify-center text-3xl shadow-inner ${isDevMode ? 'bg-green-500/20 border-2 border-green-500 animate-pulse' : 'bg-slate-100'}`}>
              🚀
            </div>

            <h1 className="text-4xl font-black mb-2 tracking-tight">{profile.name}</h1>
            <h2 className={`text-lg font-medium mb-6 ${isDevMode ? 'text-green-300' : 'text-blue-600'}`}>{profile.title}</h2>
            <p className={`mb-10 text-sm leading-relaxed ${isDevMode ? 'text-green-500/70' : 'text-slate-500'}`}>
              {profile.bio}
            </p>

            {/* IG 連結常用的按鈕牆 */}
            <div className="w-full space-y-3">
              {profile.links.map((link, i) => (
                <a 
                  key={i}
                  href={link.url}
                  className={`block w-full py-4 rounded-xl font-bold text-white transition-all transform hover:scale-[1.02] active:scale-95 shadow-md bg-gradient-to-r ${link.color}`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 專案展示區 (下捲式) */}
      <section className="max-w-4xl mx-auto py-20 px-6 w-full">
        <h3 className="text-2xl font-black mb-10 flex items-center">
          <span className="w-8 h-1 bg-current mr-4"></span>
          SELECTED WORKS
        </h3>
        
        <div className="grid grid-cols-1 gap-6">
          <div className={`p-8 rounded-3xl transition-all border ${isDevMode ? 'bg-slate-900 border-green-500/20' : 'bg-white border-slate-100 shadow-xl shadow-slate-200/50'}`}>
            <div className="text-xs font-bold uppercase tracking-widest opacity-50 mb-2">Hardware & Monitoring</div>
            <h4 className="text-xl font-bold mb-4">感測器數值監控系統</h4>
            <p className="text-sm opacity-70 mb-6">這是我在學習硬體整合時開發的專案，能有效處理高等級全亮數值的即時監控與校準。</p>
            <button className="text-sm font-bold underline underline-offset-4">VIEW PROJECT →</button>
          </div>
          {/* 未來可以在這裡加入更多專案 */}
        </div>
      </section>

      <footer className="py-10 text-center opacity-30 text-[10px] tracking-widest">
        BUILT WITH NEXT.JS / TAILWIND CSS
      </footer>
    </main>
  );
}