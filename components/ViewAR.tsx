
import React, { useEffect, useRef, useState } from 'react';
import { Camera, RefreshCw, X, ShieldCheck, AlertTriangle } from 'lucide-react';

const ViewAR: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [xrSupported, setXrSupported] = useState<boolean>(false);

  useEffect(() => {
    if ('xr' in navigator) {
      setXrSupported(true);
      console.log("BHA: WebXR detectado. Preparando engine de Realidade Aumentada...");
    } else {
      console.warn("BHA: WebXR não suportado neste terminal.");
    }

    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasPermission(true);
      } catch (err) {
        console.error("BHA-AR: Acesso à câmara negado:", err);
        setHasPermission(false);
      }
    }
    startCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  const iniciarSessaoAR = async () => {
    if ('xr' in navigator) {
      try {
        const supported = await (navigator as any).xr.isSessionSupported('immersive-ar');
        if (supported) {
          alert("BHA-Empa Yaka: Sessão Imersiva AR iniciada. Procure por superfícies planas.");
        } else {
          alert("BHA: Modo Imersivo AR não suportado. Usando visualização sobreposta.");
        }
      } catch (e) {
        console.error("BHA: Falha ao iniciar XR", e);
      }
    }
  };

  const BHA_AR_Engine = {
    ativar: () => {
      if ('xr' in navigator) {
        alert("BHA: A iniciar câmara para Realidade Aumentada...");
        iniciarSessaoAR(); 
      } else {
        alert("O teu telemóvel não suporta AR nativa. Usa o Chrome ou Safari actualizado.");
      }
    }
  };

  return (
    <div className="w-full h-full bg-black relative flex items-center justify-center overflow-hidden">
      {hasPermission === false && (
        <div className="text-white text-center p-10 z-20 animate-in fade-in duration-500">
          <Camera size={64} className="mx-auto mb-6 text-red-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.3)]" />
          <h2 className="text-2xl font-black uppercase mb-4 tracking-tighter italic">Acesso à Câmara Negado</h2>
          <p className="text-sm opacity-60 max-w-md mx-auto">Para utilizar a Realidade Aumentada BHA-Empa Yaka, permita o acesso à câmara nas definições do seu navegador.</p>
        </div>
      )}

      {hasPermission && (
        <>
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          
          <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
            <div className="w-[85%] h-[65%] border-[3px] border-blue-500/30 rounded-[3rem] relative">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full mb-6 bg-blue-700 text-white px-6 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] rounded-full flex items-center gap-2 shadow-2xl border border-white/20">
                 <ShieldCheck size={14} /> BHA-Empa Yaka AR PLATINUM CORE ACTIVE
               </div>
               
               <svg viewBox="0 0 400 300" className="w-full h-full opacity-40">
                 <defs>
                   <linearGradient id="arGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                     <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                     <stop offset="100%" stopColor="#2563eb" stopOpacity="0.2" />
                   </linearGradient>
                 </defs>
                 <path d="M80 220 L200 160 L320 220 L200 280 Z" fill="none" stroke="url(#arGrad)" strokeWidth="2" className="animate-pulse" />
                 <path d="M80 220 V100 L200 40 V160" fill="none" stroke="url(#arGrad)" strokeWidth="2" />
                 <path d="M320 220 V100 L200 40" fill="none" stroke="url(#arGrad)" strokeWidth="2" />
                 <path d="M200 160 V280" fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="6,4" opacity="0.5" />
                 <circle cx="80" cy="220" r="4" fill="#3b82f6" className="animate-ping" />
                 <circle cx="320" cy="220" r="4" fill="#3b82f6" />
                 <circle cx="200" cy="40" r="4" fill="#3b82f6" />
               </svg>

               <div className="absolute bottom-4 left-4 flex flex-col gap-1 text-[9px] font-black text-blue-400 uppercase tracking-widest bg-slate-900/40 p-3 rounded-xl border border-white/5 backdrop-blur-md">
                  <div>X: -25.9692</div>
                  <div>Y: 32.5732</div>
                  <div>ALT: 12.5m</div>
               </div>
            </div>
          </div>
        </>
      )}

      <div className="absolute top-12 left-12 z-30 flex flex-col gap-4">
        <div className="bg-slate-950/80 backdrop-blur-2xl border border-white/10 p-6 rounded-3xl text-white shadow-2xl">
          <div className="flex items-center gap-3 mb-2">
             <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse" />
             <div className="text-[10px] font-black uppercase text-blue-400 tracking-[0.3em]">Status AR Engine</div>
          </div>
          <div className="text-xl font-black italic tracking-tighter uppercase">Analisando Terreno...</div>
          {!xrSupported && (
            <div className="mt-3 flex items-center gap-2 text-amber-500 text-[9px] font-bold uppercase tracking-wider">
               <AlertTriangle size={12} /> Modo Simulação Ativo (No WebXR)
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-12 inset-x-0 z-30 flex justify-center items-center gap-8 px-12">
        <div className="flex-1 text-right desktop-only">
           <p className="text-[10px] font-black uppercase tracking-widest opacity-60 text-white">Localização Estimada</p>
           <p className="text-xl font-black tracking-tighter text-white">TERRENO BHA-A042</p>
        </div>
        
        <button 
          onClick={() => BHA_AR_Engine.ativar()}
          className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.3)] active:scale-90 transition-transform group"
        >
          <RefreshCw size={32} className="text-blue-700 group-hover:rotate-180 transition-transform duration-700" />
        </button>

        <div className="flex-1 text-left desktop-only">
           <p className="text-[10px] font-black uppercase tracking-widest opacity-60 text-white">Precisão do Modelo</p>
           <p className="text-xl font-black tracking-tighter text-blue-400">98.4% PLATINUM</p>
        </div>
      </div>
    </div>
  );
};

export default ViewAR;
