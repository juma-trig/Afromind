import React, { useState } from 'react';
import { LogoIcon } from './Logo';

interface BrandedLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const BrandedLogo = ({ className = "", size = 'md' }: BrandedLogoProps) => {
  const [error, setError] = useState(false);
  
  const sizes = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-24 h-24",
    xl: "w-32 h-32"
  };

  const logoPath = "/input_file_0.png";

  if (error) {
    return (
      <div className={`${sizes[size]} ${className} relative bg-zinc-900 rounded-2xl flex items-center justify-center p-1 border border-white/5`}>
        <LogoIcon className="w-full h-full" />
      </div>
    );
  }

  return (
    <div className={`${sizes[size]} ${className} relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-zinc-900 group`}>
      <img 
        src={logoPath} 
        className="w-full h-full object-cover relative z-20 group-hover:scale-110 transition-transform duration-700" 
        alt="Afrominds Logo"
        onError={() => setError(true)}
      />
      {/* Background glow and fallback */}
      <div className="absolute inset-0 z-10 bg-gradient-to-br from-indigo-600/50 via-purple-600/30 to-zinc-900 flex items-center justify-center">
         <LogoIcon className="w-full h-full opacity-50" />
      </div>
    </div>
  );
};
