'use client';

import { useState, useEffect } from 'react';

// --- 這裡新增一個打字機小元件 ---
function Typewriter({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState('');
  
  useEffect(() => {
    let i = 0;
    setDisplayText(''); // 重置文字
    const timer = setInterval(() => {
      setDisplayText(text.substring(0, i));
      i++;
      if (i > text.length) clearInterval(timer);
    }, 50); // 打字速度，數字越小越快
    return () => clearInterval(timer);
  }, [text]);

  return <span>{displayText}<span className="animate-pulse">|</span></span>;
}

export default function Home() {
  const [isDevMode, setIsDevMode] = useState(false);

  const profile = {
    name: "你的真名", // 👈 這裡快改成你的名字！
    title: isDevMode ? "Full-Stack Developer" : "資工系轉考生 / 數位創作者",
    bio: "熱衷於將創意轉化為程式碼。無論是硬體監測還是前端設計，我享受從零到一的過程。",
    links: [
      { name: "Instagram", url: "https://instagram.com/你的帳號", color: "from-purple-500 to-pink-500" },
      { name: "GitHub", url: "https://github.com/你的帳號", color: "from-gray-700 to-gray-900" },
      { name: "學業計畫書", url: "#", color: "from-blue-500 to-cyan-500" },
    ]
  };

  return (
    <main className={`min-h-screen flex flex-col transition-all duration-700 ${isDevMode ? 'bg-black text-green-400 font-mono' : 'bg-slate-50 text-slate-900'}`}>
      {/* 導覽列優化：左上角改名 */}
      <nav className="fixed top-0 w-full p-6 flex justify-between items-center z-50 backdrop-blur-md">
        <div className="font-black tracking-tighter text-2xl italic">DEV_LOG.</div>
        {/* ... (原本的切換按鈕保持不變) */}
      </nav>

      <section className="min-h-screen flex items-center justify-center p-4"> {/* 👈 這裡改 p-4，手機版才不會太擠 */}
        <div className={`relative z-10 p-8 md:p-12 rounded-[2rem] shadow-2xl transition-all duration-500 max-w-2xl w-full ${isDevMode ? 'bg-slate-900/80 border border-green-500/30' : 'bg-white border border-slate-100'}`}>
          <div className="flex flex-col items-center text-center">
            
            {/* 火箭圖示：加上 hover 飛走特效 */}
            <div className="w-32 h-32 rounded-full mb-6 flex items-center justify-center text-4xl shadow-inner bg-slate-100 cursor-pointer hover:-translate-y-20 hover:translate-x-20 transition-all duration-500 ease-in-out">
              🚀
            </div>

            <h1 className="text-4xl font-black mb-2 tracking-tight">{profile.name}</h1>
            <h2 className={`text-lg font-medium mb-6 ${isDevMode ? 'text-green-300' : 'text-blue-600'}`}>{profile.title}</h2>
            
            {/* 👈 使用打字機元件 */}
            <p className={`mb-10 text-sm leading-relaxed min-h-[3rem] ${isDevMode ? 'text-green-500/70' : 'text-slate-500'}`}>
              <Typewriter text={profile.bio} />
            </p>

            <div className="w-full space-y-3 px-2 md:px-0"> {/* 👈 手機版按鈕內縮優化 */}
              {profile.links.map((link, i) => (
                <a key={i} href={link.url} className={`block w-full py-4 rounded-xl font-bold text-white shadow-md bg-gradient-to-r ${link.color} hover:brightness-110 active:scale-95 transition-all`}>
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ... (其餘部分保持不變) */}
    </main>
  );
} 