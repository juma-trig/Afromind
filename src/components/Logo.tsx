import React from 'react';

export const LogoIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <div className={`${className} bg-zinc-950 rounded-2xl flex items-center justify-center relative overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.4)] border border-white/5 group`}>
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-transparent to-purple-500/20 group-hover:opacity-100 transition-opacity duration-700"></div>
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-600 via-purple-400 to-indigo-600 opacity-50"></div>
    
    <div className="relative z-10 flex items-center justify-center p-2">
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(79,70,229,0.8)]">
        <path 
          d="M50 5L95 85H5L50 5Z" 
          fill="none" 
          stroke="url(#logo-grad)" 
          strokeWidth="12" 
          strokeLinejoin="round"
        />
        <path 
          d="M50 25L78 75H22L50 25Z" 
          fill="none" 
          stroke="url(#logo-grad)" 
          strokeWidth="8" 
          strokeLinejoin="round"
          className="opacity-60"
        />
        <path 
          d="M50 45L62 65H38L50 45Z" 
          fill="url(#logo-grad)" 
          className="animate-pulse"
        />
        <defs>
          <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  </div>
);

export const LogoWordmark = ({ className = "h-6" }: { className?: string }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <LogoIcon className="w-9 h-9" />
    <div className="flex flex-col leading-none">
      <span className="text-xl font-black text-white tracking-tighter uppercase italic">Afrominds</span>
      <span className="text-[8px] font-bold text-brand-secondary tracking-[0.2em] uppercase">Professional Mastery</span>
    </div>
  </div>
);
