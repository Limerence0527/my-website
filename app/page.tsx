'use client';

import { useState, useEffect } from 'react';

// 1. 打字機元件 (保持不變)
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
  const [isDevMode, setIsDevMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // 💡 拼圖 1：新增暗黑模式狀態
  const [isDarkMode, setIsDarkMode] = useState(false);

  // 💡 拼圖 2：當狀態改變時，手動切換 html class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const profile = {
    name: "林威辰(Limerence LIN)",
    // 讓 Title 隨模式更換
    title: isDevMode ? "Full-Stack Developer" : "在讀資訊與通訊學系",
    bio: "希望將創意轉化為程式碼，將想法具象化呈現。",
    links: [
      { name: "Instagram", url: "https://www.instagram.com/linwc31415926/", color: "from-purple-500 to-pink-500" },
      { name: "GitHub", url: "#", color: "from-gray-700 to-gray-900" },
    ]
  };

  return (
    // 💡 拼圖 3：修改外層容器的背景與文字顏色
    <main className={`min-h-screen flex flex-col select-none transition-all duration-700 
      ${isDarkMode ? 'bg-slate-950 text-slate-100' : (isDevMode ? 'bg-black text-green-400' : 'bg-slate-50 text-slate-900')} 
      ${isDevMode ? 'font-mono' : 'font-sans'}`}>
      
      {/* 導覽列 */}
      <nav className="fixed top-0 w-full p-6 flex justify-between items-center z-50 backdrop-blur-md border-b border-white/5">
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-black tracking-tighter text-2xl italic cursor-pointer hover:opacity-70 transition-opacity"
        >
          WEICHEN.
        </div>
        
        <div className="flex items-center gap-3">
          {/* ☀️/🌙 拼圖 4：太陽/月亮切換按鈕 */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-all text-xl"
          >
            {isDarkMode ? '🌙' : '☀️'}
          </button>

          <button 
            onClick={() => setIsDevMode(!isDevMode)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all border 
              ${isDarkMode ? 'border-cyan-400 text-cyan-400' : (isDevMode ? 'border-green-400' : 'border-slate-900')}`}
          >
            {isDevMode ? "NORMAL_MODE" : "啟動開發者模式"}
          </button>
        </div>
      </nav>

      {/* 個人名片區塊 */}
      <section className="min-h-screen flex items-center justify-center p-4">
        {/* 卡片本體：加入 dark:bg-slate-900 支援 */}
        <div className={`relative z-10 p-8 md:p-12 rounded-[2rem] shadow-2xl transition-all duration-500 max-w-2xl w-full 
          ${isDarkMode ? 'bg-slate-900/80 border border-white/10' : (isDevMode ? 'bg-slate-900/80 border border-green-500/30' : 'bg-white border border-slate-100')}`}>
          
          <div className="flex flex-col items-center text-center">
            {/* 照片區塊 (保留你的邏輯) */}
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
            <h2 className={`text-lg font-medium mb-6 ${isDarkMode ? 'text-cyan-400' : (isDevMode ? 'text-green-300' : 'text-blue-600')}`}>{profile.title}</h2>
            
            <p className="mb-10 text-sm leading-relaxed min-h-[3rem] opacity-80">
              <Typewriter text={profile.bio} />
            </p>

            {/* 按鈕群 */}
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

      {/* Modal 視窗 (同樣支援暗黑模式) */}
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