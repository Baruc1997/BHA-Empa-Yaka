
import React, { useEffect, useState, useMemo } from 'react';
import Logo from './Logo';

interface Props {
  onComplete: () => void;
}

const IntroCinematic: React.FC<Props> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 0.5; // Slower, more cinematic progress
      });
    }, 50);

    return () => {
      clearInterval(interval);
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const exitTimer = setTimeout(() => setIsExiting(true), 2000);
      const completeTimer = setTimeout(() => onComplete(), 3000);
      return () => {
        clearTimeout(exitTimer);
        clearTimeout(completeTimer);
      };
    }
  }, [progress, onComplete]);

  const currentPhase = useMemo(() => {
    if (progress < 33) return 'gold';
    if (progress < 66) return 'mic';
    return 'blue';
  }, [progress]);

  const backgroundStyles = useMemo(() => {
    if (currentPhase === 'gold') return 'bg-[#1a1a1a]';
    if (currentPhase === 'mic') return 'bg-[#0f172a]';
    return 'bg-[#7eb6e0]';
  }, [currentPhase]);

  const formattedDate = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZoneName: 'short'
  });

  return (
    <div className={`fixed inset-0 z-[2000] flex items-center justify-center overflow-hidden transition-all duration-1000 
      ${isExiting ? 'opacity-0 scale-110 blur-3xl' : 'opacity-100 scale-100'}
      ${backgroundStyles}`}>
      
      {/* Dynamic Background Overlays */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${currentPhase === 'blue' ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#add8e6] via-[#7eb6e0] to-[#add8e6]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className="w-[150vh] h-[150vh] rotate-45 bg-white/20 blur-[100px]"
            style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
          />
        </div>
      </div>

      <div className={`absolute inset-0 transition-opacity duration-1000 ${currentPhase === 'gold' ? 'opacity-100' : 'opacity-0'}`}>
         <div className="absolute inset-0 bg-gradient-radial from-amber-900/10 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="animate-in fade-in zoom-in duration-700 key={currentPhase}">
          <Logo size={200} variant={currentPhase as any} />
        </div>

        {/* Loading Bar */}
        <div className="mt-12 flex flex-col items-center gap-3">
          <div className="w-64 h-[1px] bg-white/10 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-300 ease-out shadow-[0_0_10px_white] ${currentPhase === 'gold' ? 'bg-amber-400' : 'bg-white'}`} 
              style={{ width: `${progress}%` }} 
            />
          </div>
          <div className="text-[7px] font-black uppercase tracking-[0.5em] text-white/30">
            Platinum AEC Engine v2026.1
          </div>
        </div>
      </div>

      {/* Date and Time Footer */}
      <div className="absolute bottom-10 right-10 text-white/40 font-bold text-[9px] tracking-widest animate-in fade-in duration-1000 delay-500">
        {formattedDate} | {formattedTime}
      </div>

      {/* Decorative Sparkle at corner */}
      <div className="absolute bottom-6 right-6 opacity-20">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
          <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10L12 0Z" />
        </svg>
      </div>

      <style>{`
        .bg-gradient-radial {
          background-image: radial-gradient(circle at center, var(--tw-gradient-from), var(--tw-gradient-to));
        }
      `}</style>
    </div>
  );
};

export default IntroCinematic;
