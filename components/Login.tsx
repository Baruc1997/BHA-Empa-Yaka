
import React, { useState, useEffect } from 'react';
import { Fingerprint, ShieldCheck, Mail, Lock, UserPlus, LogIn, Loader2, Cpu, Globe, Terminal } from 'lucide-react';
import Logo from './Logo';

interface Props {
  onLogin: (name: string, avatar?: string, role?: string) => void;
  onShowRegister: () => void;
}

const Login: React.FC<Props> = ({ onLogin, onShowRegister }) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState<'credentials' | 'processing' | 'success'>('credentials');
  const [error, setError] = useState('');

  const BARUC_AVATAR = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const id = identifier.toLowerCase().trim();
    if (id.includes('baruc') || id === '2026' || id === 'admin') {
      setStep('processing');
    } else {
      setError('Terminal bloqueado. Credenciais BHA Platinum não detetadas.');
    }
  };

  useEffect(() => {
    if (step === 'processing') {
      const t1 = setTimeout(() => setStep('success'), 1800);
      return () => clearTimeout(t1);
    }
    if (step === 'success') {
      const t2 = setTimeout(() => onLogin('Baruc Henriques Alfândega', BARUC_AVATAR, 'Master BIM Admin'), 1200);
      return () => clearTimeout(t2);
    }
  }, [step, onLogin]);

  return (
    <div className="min-h-screen w-full bg-[#0d1117] flex items-center justify-center p-4 md:p-8 relative overflow-hidden safe-top safe-bottom selection:bg-cyan-500/30">
      
      {/* Complex Dynamic Gradient Background (Blue, Grey, Teal/Green) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d1117] via-[#1e293b] to-[#064e3b] opacity-90" />
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-600/10 blur-[120px] rounded-full animate-pulse" />
      </div>

      {/* Grid Overlay */}
      <div 
        className="absolute inset-0 z-1 opacity-[0.08] pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px' 
        }} 
      />

      <div className="max-w-md w-full relative z-10 animate-in fade-in zoom-in duration-700">
        {/* Header Section - Ajuste responsivo de mt para descer o logo conforme o dispositivo */}
        <div className="flex flex-col items-center mb-10 text-center px-4 mt-32 sm:mt-48 md:mt-60 lg:mt-64">
          <Logo size={110} theme="dark" className="flex-col !gap-5" />
          <div className="mt-8 space-y-2">
            <h2 className="text-white font-black text-2xl md:text-3xl tracking-tighter italic uppercase">Terminal de Acesso</h2>
            <div className="flex items-center justify-center gap-3">
              <span className="h-[1px] w-8 bg-cyan-500/50" />
              <p className="text-cyan-400 font-black text-[10px] uppercase tracking-[0.4em] italic">PLATINUM CORE v3.5</p>
              <span className="h-[1px] w-8 bg-cyan-500/50" />
            </div>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900/40 backdrop-blur-3xl border border-white/10 p-6 md:p-10 rounded-[2.5rem] md:rounded-[3.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.5)] relative overflow-hidden group">
          
          {/* Subtle Inner Glow */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl group-hover:bg-cyan-500/10 transition-all duration-700" />

          {step === 'credentials' ? (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              {error && (
                <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-xl text-red-400 text-[10px] font-black text-center flex items-center justify-center gap-2 animate-shake">
                   <AlertCircle size={14} /> {error}
                </div>
              )}
              
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <Mail size={12} className="text-cyan-500" /> Identidade BHA
                  </label>
                  <input 
                    type="text" 
                    value={identifier} 
                    onChange={(e) => setIdentifier(e.target.value)} 
                    required 
                    className="w-full bg-white/5 border border-white/10 text-white p-4 rounded-2xl font-bold focus:ring-2 focus:ring-cyan-500/50 outline-none text-sm transition-all placeholder:text-slate-600 shadow-inner" 
                    placeholder="E-mail ou ID Platinum" 
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <Lock size={12} className="text-cyan-500" /> Chave Encriptada
                  </label>
                  <input 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                    className="w-full bg-white/5 border border-white/10 text-white p-4 rounded-2xl font-bold focus:ring-2 focus:ring-cyan-500/50 outline-none text-sm transition-all placeholder:text-slate-600 shadow-inner" 
                    placeholder="••••••••" 
                  />
                </div>
              </div>

              <div className="grid gap-4 pt-4">
                <button 
                  type="submit" 
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white p-5 rounded-2xl font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-cyan-600/20 flex items-center justify-center gap-3 text-[11px] active:scale-95 group/btn"
                >
                  <LogIn size={18} className="group-hover:translate-x-1 transition-transform" /> Iniciar Sessão
                </button>
                <div className="flex items-center gap-4">
                  <div className="h-[1px] flex-1 bg-white/5" />
                  <span className="text-[9px] font-black text-slate-600">OR</span>
                  <div className="h-[1px] flex-1 bg-white/5" />
                </div>
                <button 
                  type="button" 
                  onClick={onShowRegister} 
                  className="w-full bg-white/5 border border-white/10 text-slate-300 p-5 rounded-2xl font-black uppercase tracking-widest hover:bg-white/10 transition-all text-[10px] flex items-center justify-center gap-3 active:scale-95"
                >
                  <UserPlus size={18} /> Novo Consultor
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-12 space-y-10">
               <div className="relative w-40 h-40 mx-auto">
                 {step === 'processing' ? (
                   <>
                     <div className="absolute inset-0 border-[3px] border-cyan-500/10 rounded-full" />
                     <div className="absolute inset-0 border-[3px] border-cyan-500 border-t-transparent rounded-full animate-spin" />
                     <div className="absolute inset-4 border-[1px] border-emerald-500/20 rounded-full animate-pulse" />
                     <Cpu size={50} className="absolute inset-0 m-auto text-cyan-400 animate-pulse" />
                   </>
                 ) : (
                   <div className="bg-cyan-500 rounded-full w-full h-full flex items-center justify-center shadow-[0_0_50px_rgba(34,211,238,0.4)] border-4 border-slate-900 animate-bounce">
                     <ShieldCheck size={64} className="text-slate-900" />
                   </div>
                 )}
               </div>
               <div className="space-y-2">
                 <h3 className="text-white font-black uppercase tracking-[0.2em] italic text-2xl">
                   {step === 'processing' ? 'AUTENTICANDO...' : 'BEM-VINDO, MASTER'}
                 </h3>
                 <p className="text-cyan-400 font-black uppercase tracking-[0.4em] text-[9px] animate-pulse">
                   {step === 'processing' ? 'A carregar biblioteca BIM...' : 'Acesso total concedido'}
                 </p>
               </div>
            </div>
          )}
          
          {/* Scanline / HUD Effect */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[inherit]">
             <div className="absolute top-0 left-0 w-full h-[1px] bg-cyan-500/10 animate-[scanline_4s_linear_infinite]" />
          </div>
        </div>

        {/* Footer Meta */}
        <div className="mt-12 flex flex-col items-center gap-4 opacity-50">
           <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
               <Globe size={12} className="text-slate-400" />
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">AEC Global Hub</span>
             </div>
             <div className="flex items-center gap-2">
               <Terminal size={12} className="text-slate-400" />
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">BHA Shell 2.0</span>
             </div>
           </div>
           <p className="text-[8px] font-black text-slate-500 uppercase tracking-[0.6em] text-center italic">
             BARUC HENRIQUES ALFÂNDEGA • PLATINUM CORE 2026
           </p>
        </div>
      </div>
      
      {/* Dynamic Floating Elements */}
      <div className="absolute top-10 left-10 hidden lg:block opacity-20">
         <div className="w-16 h-16 border border-cyan-500/30 rounded-full animate-spin-slow" />
      </div>
      <div className="absolute bottom-10 right-10 hidden lg:block opacity-20">
         <div className="w-24 h-2 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent rounded-full animate-pulse" />
      </div>
    </div>
  );
};

const AlertCircle = ({ size, className }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

export default Login;
