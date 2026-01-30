
import React, { useMemo } from 'react';
import { DisplayMode } from '../types';

interface Props {
  solarTime?: number; // 0 to 24
  isError?: boolean;
  mode?: DisplayMode;
}

const RealisticBuilding: React.FC<{
  height: number;
  width: number;
  left: string;
  type: 'glass' | 'residential' | 'tower' | 'wireframe';
  isNight: boolean;
}> = ({ height, width, left, type, isNight }) => {
  return (
    <div
      className="absolute bottom-0 transition-all duration-1000 ease-in-out group"
      style={{
        height: `${height}%`,
        width: `${width}px`,
        left,
        zIndex: type === 'wireframe' ? 20 : 10,
      }}
    >
      <div className={`w-full h-full relative overflow-visible ${
        type === 'wireframe' 
          ? 'border-2 border-cyan-400/50 bg-cyan-900/10' 
          : isNight ? 'bg-slate-900/80' : 'bg-slate-200/90'
      } border-x border-t border-white/10 shadow-2xl backdrop-blur-sm`}>
        
        <div className="absolute inset-0 grid grid-cols-4 gap-1 p-2 opacity-50">
          {[...Array(Math.floor(height / 2))].map((_, i) => (
            <div
              key={i}
              className={`h-3 rounded-sm transition-all duration-700 ${
                type === 'wireframe' 
                  ? 'border border-cyan-400/30' 
                  : isNight && Math.random() > 0.8 
                    ? 'bg-amber-300 shadow-[0_0_8px_#fbbf24]' 
                    : 'bg-white/5 border border-white/10'
              }`}
            />
          ))}
        </div>

        {type === 'residential' && !isNight && (
          <div className="absolute inset-0 flex flex-col justify-around py-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-full h-1 bg-emerald-600/30 blur-[2px]" />
            ))}
          </div>
        )}

        {type === 'wireframe' && (
          <>
            <div className="absolute inset-0 animate-pulse bg-cyan-400/5" />
            <div className="absolute -inset-1 border border-cyan-400/20" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent h-1/4 animate-[scanline_3s_linear_infinite]" />
          </>
        )}

        <div className={`absolute -top-4 left-0 w-full h-4 ${isNight ? 'bg-slate-800' : 'bg-slate-300'} border-t border-white/20`}>
          {type === 'tower' && (
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-1 h-12 bg-slate-500">
              <div className={`w-2 h-2 rounded-full absolute top-0 -left-0.5 ${isNight ? 'bg-red-500 animate-pulse shadow-[0_0_10px_red]' : 'bg-slate-400'}`} />
            </div>
          )}
        </div>
      </div>
      
      <div className="absolute -bottom-2 w-[120%] -left-[10%] h-4 bg-black/20 blur-xl" />
    </div>
  );
};

const DynamicBackground: React.FC<Props> = ({ solarTime = 12, isError = false, mode = DisplayMode.DESIGN }) => {
  const isNight = solarTime >= 19 || solarTime <= 5;
  const isGolden = (solarTime > 17 && solarTime < 19) || (solarTime > 5 && solarTime < 7);

  const skyStyles = useMemo(() => {
    if (isError) return 'from-red-950 via-slate-950 to-black';
    if (mode === DisplayMode.ESTALEIRO) return 'from-slate-100 via-white to-slate-200';
    if (isNight) return 'from-[#0f172a] via-[#020617] to-black';
    if (isGolden) return 'from-orange-900/40 via-blue-900/40 to-slate-900';
    return 'from-[#1e293b] via-[#0f172a] to-[#020617]';
  }, [isNight, isGolden, isError, mode]);

  const buildings = [
    { height: 75, width: 140, left: '5%', type: 'tower' as const },
    { height: 60, width: 180, left: '18%', type: 'residential' as const },
    { height: 85, width: 120, left: '35%', type: 'glass' as const },
    { height: 55, width: 220, left: '52%', type: 'residential' as const },
    { height: 95, width: 160, left: '72%', type: 'glass' as const },
    { height: 65, width: 200, left: '88%', type: 'wireframe' as const }, 
  ];

  return (
    <div className={`fixed inset-0 pointer-events-none z-0 transition-all duration-1000 overflow-hidden bg-gradient-to-b ${skyStyles}`}>
      
      <div className="absolute top-12 left-1/2 -translate-x-1/2 flex flex-col items-center z-50 text-white animate-in fade-in duration-1000">
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-black italic tracking-tighter">
            <span className="text-blue-400">BHA</span>-Empa Yaka
          </h1>
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-80 mt-2">
          Desenvolvido por <span className="text-blue-400">Baruc Henriques Alfândega</span>
        </p>
      </div>

      <div className="absolute top-12 right-12 text-right z-50 animate-in fade-in duration-1000">
        <div className="text-white text-sm font-black tracking-widest">{solarTime}:00 PM CAT</div>
        <div className="text-blue-400/60 text-[10px] font-bold uppercase">BIM CORE ACTIVE</div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2/3 overflow-visible opacity-60">
        <div className="relative w-full h-full translate-y-12">
          {buildings.map((b, i) => (
            <RealisticBuilding
              key={i}
              height={b.height}
              width={b.width}
              left={b.left}
              isNight={isNight}
              type={b.type}
            />
          ))}
        </div>
      </div>

      <div 
        className="absolute inset-0 opacity-[0.15]" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.2) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          transform: 'perspective(1000px) rotateX(60deg) translateY(-20%)',
          transformOrigin: 'bottom'
        }} 
      />

      <div className="scanline opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      <div 
        className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-[120vw] h-[40vh] blur-[150px] transition-all duration-1000 ${
          isNight ? 'bg-blue-600/10' : isGolden ? 'bg-orange-500/10' : 'bg-blue-400/5'
        }`} 
      />
    </div>
  );
};

export default DynamicBackground;
