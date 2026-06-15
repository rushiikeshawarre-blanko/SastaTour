
import React, { useState, useEffect } from 'react';

const InstallPrompt: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile and check if already in standalone mode
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone;
    const isMobileDevice = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    
    setIsMobile(isMobileDevice);
    if (isMobileDevice && !isStandalone) {
      // Show prompt after 3 seconds
      const timer = setTimeout(() => setIsVisible(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 z-[200] animate-in slide-in-from-bottom-10 duration-500 no-print">
      <div className="bg-slate-900 rounded-[2.5rem] p-6 shadow-2xl border border-white/10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-blue-500/20 animate-bounce-dot">
            📱
          </div>
          <div>
            <h4 className="text-white font-black text-sm tracking-tight">Download SastaTour App</h4>
            <p className="text-blue-400 text-[10px] font-bold uppercase tracking-widest">Add to your home screen</p>
          </div>
        </div>
        
        <div className="flex gap-2">
           <button 
            onClick={() => setIsVisible(false)}
            className="p-3 text-white/40 hover:text-white"
           >
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
           </button>
           <button 
            onClick={() => {
              alert("To download:\n1. Tap 'Share' or 'Menu'\n2. Scroll down & tap 'Add to Home Screen'");
            }}
            className="px-6 py-3 bg-blue-600 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-blue-700 transition-all active:scale-95 shadow-xl shadow-blue-600/20"
           >
             Install
           </button>
        </div>
      </div>
    </div>
  );
};

export default InstallPrompt;
