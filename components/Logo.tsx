
import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: number;
  variant?: 'gold' | 'mic' | 'blue';
  theme?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ className = "", showText = true, size = 48, variant = 'blue', theme = 'dark' }) => {
  const textColor = theme === 'light' ? 'text-slate-900' : 'text-white';
  const subTextColor = theme === 'light' ? 'text-slate-500' : 'text-cyan-400';

  if (variant === 'gold') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <div className="relative mb-6" style={{ width: size, height: size }}>
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f3e5ab" />
                <stop offset="50%" stopColor="#d4af37" />
                <stop offset="100%" stopColor="#b8860b" />
              </linearGradient>
            </defs>
            <path d="M50 15V25M50 20C55 20 58 23 58 28C58 33 55 36 50 36C45 36 42 33 42 28C42 23 45 20 50 20Z" stroke="url(#goldGrad)" strokeWidth="3" />
            <path d="M50 36L35 85M50 36L65 85" stroke="url(#goldGrad)" strokeWidth="3" strokeLinecap="round" />
            <path d="M42 60H58M50 54V66" stroke="url(#goldGrad)" strokeWidth="2" />
            <path d="M25 85H75M75 85V70L50 50L25 70V85" stroke="url(#goldGrad)" strokeWidth="2" strokeOpacity="0.5" />
            <path d="M68 64V55H73V68" stroke="url(#goldGrad)" strokeWidth="2" strokeOpacity="0.5" />
          </svg>
        </div>
        {showText && (
          <div className="flex flex-col items-center gap-2">
            <h1 className={`${textColor} text-5xl font-black tracking-widest`}>BHA</h1>
            <p className={`${textColor} font-bold text-[10px] uppercase tracking-[0.3em] max-w-[280px]`}>BHA MODELAÇÃO DE INFORMATION DA CONSTRUCTION CIVIL</p>
            <div className={`w-12 h-[1px] ${theme === 'light' ? 'bg-slate-200' : 'bg-white/20'} my-2`} />
            <span className={`${theme === 'light' ? 'text-slate-400' : 'text-white/60'} font-medium text-[8px] uppercase tracking-[0.4em]`}>BARUC HENNRIQUES ALFÂNDEGA, CRIADOR DO APP.</span>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'mic') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <div className="relative mb-6" style={{ width: size * 1.5, height: size }}>
           <svg viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-90">
             <path d="M40 90V40L60 30L80 40V90" fill={theme === 'light' ? '#cbd5e1' : '#1e293b'} stroke="#38bdf8" />
             <path d="M90 90V20L110 10L130 20V90" fill={theme === 'light' ? '#94a3b8' : '#0f172a'} stroke="#38bdf8" />
             <path d="M140 90V50L160 40L180 50V90" fill={theme === 'light' ? '#cbd5e1' : '#1e293b'} stroke="#38bdf8" />
             <path d="M20 95H180" stroke="#38bdf8" strokeWidth="0.5" strokeDasharray="4 4" />
           </svg>
        </div>
        {showText && (
          <div className="flex flex-col items-center">
            <h1 className={`${textColor} text-5xl font-black italic tracking-tighter`}>
              <span className="text-cyan-600">BHA</span>-MIC
            </h1>
            <p className={`${theme === 'light' ? 'text-slate-500' : 'text-white/60'} font-bold text-[10px] uppercase tracking-[0.4em] mt-3`}>Desenrolado por Baruc Henriques Alfândega</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <div 
          className="absolute inset-0 bg-cyan-400/40 blur-[20px] rounded-full scale-125 animate-pulse" 
          style={{ filter: 'blur(12px)' }}
        />
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 w-full h-full drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
        >
          <circle cx="50" cy="50" r="46" fill="white" />
          <path 
            d="M35 30V50L45 60V75" 
            stroke="#22d3ee" 
            strokeWidth="7" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          <path 
            d="M55 25V45L65 55V70" 
            stroke="#22d3ee" 
            strokeWidth="7" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
        </svg>
      </div>
      
      {showText && (
        <span 
          className={`${textColor} font-medium text-3xl tracking-tight whitespace-nowrap`}
          style={{ 
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            filter: theme === 'dark' ? 'drop-shadow(0 0 10px rgba(34,211,238,0.9))' : 'none'
          }}
        >
          BHA-Empa Yaka
        </span>
      )}
    </div>
  );
};

export default Logo;
