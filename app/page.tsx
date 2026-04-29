'use client';

import { useState, useEffect } from 'react';

// 1. 打字機元件
function Typewriter({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState('');
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayText(text.substring(0, i));
      i++;
      if (i > text.length) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, [text]);
  return <span>{displayText}<span className="animate-pulse">|</span></span>;
}

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // 當狀態改變時，手動切換 html class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const profile = {
    name: "林威辰(Limerence LIN)",
    title: "在讀資訊與通訊學系", // 👈 這裡已修復原本的語法錯誤
    bio: "希望將創意轉化為程式碼，將想法具象化呈現。",
    links: [
      { name: "Instagram", url: "https://www.instagram.com/linwc31415926/", color: "from-purple-500 to-pink-500" },
      { name: "GitHub", url: "#", color: "from-gray-700 to-gray-900" },
    ]
  };

  return (
    // 💡 修正了這裡遺失的結尾括號與樣式
    <main className={`min-h-screen flex flex-col items-center select-none transition-all duration-700 
      ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* 導覽列 */}
      <nav className="fixed top-0 w-full p-6 flex justify-between items-center z-50 backdrop-blur-md border-b border-white/5">
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-black tracking-tighter text-2xl italic cursor-pointer hover:opacity-70 transition-opacity"
        >
          WEICHEN.
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="group flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isDarkMode ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]' : 'bg-slate-400'}`}></span>
            <span className="text-[10px] font-black tracking-widest uppercase opacity-80">
              {isDarkMode ? 'Light_Mode' : 'Dark_Mode'}
            </span>
          </button>
        </div>
      </nav>

      {/* 個人名片區塊 */}
      <section className="min-h-screen flex items-center justify-center p-4 w-full">
        <div className={`relative z-10 p-8 md:p-12 rounded-[2rem] shadow-2xl transition-all duration-500 max-w-2xl w-full 
          ${isDarkMode ? 'bg-slate-900/80 border border-white/10' : 'bg-white border border-slate-100'}`}>
          
          <div className="flex flex-col items-center text-center">
            <div className="relative group mb-6">
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl bg-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="/me.jpg" 
                  alt="Profile"
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
                  onError={(e) => { (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=林+威辰&background=random"; }}
                />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
            </div>

            <h1 className="text-4xl font-black mb-2 tracking-tight">{profile.name}</h1>
            <h2 className={`text-lg font-medium mb-6 ${isDarkMode ? 'text-cyan-400' : 'text-blue-600'}`}>{profile.title}</h2>
            
            <p className="mb-10 text-sm leading-relaxed min-h-[3rem] opacity-80 text-slate-500 dark:text-slate-400">
              <Typewriter text={profile.bio} />
            </p>

            <div className="w-full space-y-3 px-2">
              {profile.links.map((link, i) => (
                <a key={i} href={link.url} className={`block w-full py-4 rounded-xl font-bold text-white shadow-md bg-gradient-to-r ${link.color} hover:brightness-110 active:scale-95 transition-all text-center`}>
                  {link.name}
                </a>
              ))}
              
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full py-4 rounded-xl font-bold text-white shadow-md bg-gradient-to-r from-blue-500 to-cyan-500 hover:brightness-110 active:scale-95 transition-all"
              >
                學業計畫書
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 專案快看區塊 - 移動到名片下方 */}
      <section className="pb-20 px-4 w-full flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
          <div className={`p-6 rounded-2xl border transition-all hover:shadow-lg ${isDarkMode ? 'bg-slate-900 border-white/5' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">🔌</span>
              <h3 className="font-bold">IoT 光敏監測系統</h3>
            </div>
            <p className="text-xs opacity-70 leading-relaxed">
              整合 Arduino 與 C#，實作即時光強數據採樣與等級分類算法（Level 1-4）。
            </p>
            <div className="mt-4 flex gap-2">
              <span className="text-[10px] px-2 py-1 rounded-md bg-cyan-500/10 text-cyan-500 font-mono">C#</span>
              <span className="text-[10px] px-2 py-1 rounded-md bg-purple-500/10 text-purple-500 font-mono">Arduino</span>
            </div>
          </div>
          {/* 第二個專案預留位 */}
          <div className={`p-6 rounded-2xl border border-dashed opacity-50 flex items-center justify-center ${isDarkMode ? 'border-white/20' : 'border-slate-300'}`}>
            <span className="text-xs text-slate-400 italic">Project Loading...</span>
          </div>
        </div>
      </section>

      {/* Modal 視窗 */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white dark:bg-slate-900 text-slate-900 dark:text-white w-full max-w-2xl p-8 rounded-3xl shadow-2xl border border-white/20 animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <span className="mr-2">📊</span> 技術數據與計畫
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-2 rounded-xl border border-slate-100 dark:border-slate-700">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://github-readme-stats.vercel.app/api?username=Limerence0527&show_icons=true&theme=transparent&title_color=0891b2&icon_color=0891b2&text_color=${isDarkMode ? 'cbd5e1' : '64748b'}&bg_color=00000000&hide_border=true`} alt="GitHub Stats" className="w-full" />
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-2 rounded-xl border border-slate-100 dark:border-slate-700">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://github-readme-stats.vercel.app/api/top-langs/?username=Limerence0527&layout=compact&theme=transparent&title_color=a855f7&text_color=${isDarkMode ? 'cbd5e1' : '64748b'}&bg_color=00000000&hide_border=true`} alt="Top Langs" className="w-full" />
              </div>
            </div>

            <div className="space-y-4 text-sm border-t border-slate-100 dark:border-slate-800 pt-6">
              <div className="space-y-3">
                <p className="border-l-4 border-cyan-500 pl-3">● 2026 Q3: 強化演算法實作，參與開源專案</p>
                <p className="border-l-4 border-purple-500 pl-3">● 2026 Q4: 完成硬體監測系統與 Web 端之深度整合</p>
                <p className="border-l-4 border-blue-500 pl-3">● 2027 Q1: 準備資工專業科目面試與作品集整理</p>
              </div>
            </div>

            <button onClick={() => setIsModalOpen(false)} className="mt-8 w-full py-3 bg-slate-100 dark:bg-slate-800 rounded-xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              確認並關閉
            </button>
          </div>
        </div>
      )}
    </main>
  );
}