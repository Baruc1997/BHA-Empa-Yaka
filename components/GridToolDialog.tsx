
import React, { useState } from 'react';
import { X, GripVertical, Info, Hash, Type, ChevronRight } from 'lucide-react';

interface Props {
  onClose: () => void;
  onGenerate: (config: { xDistances: number[], yDistances: number[] }) => void;
}

const GridToolDialog: React.FC<Props> = ({ onClose, onGenerate }) => {
  const [xInput, setXInput] = useState('5, 5, 4, 5');
  const [yInput, setYInput] = useState('4, 3.5, 3.5, 4');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const xDistances = xInput.split(',').map(v => parseFloat(v.trim())).filter(v => !isNaN(v));
    const yDistances = yInput.split(',').map(v => parseFloat(v.trim())).filter(v => !isNaN(v));
    onGenerate({ xDistances, yDistances });
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-300 p-4">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-[0_50px_100px_rgba(0,0,0,0.4)] overflow-hidden border border-slate-200 font-sans">
        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl">
              <GripVertical size={20} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tighter italic">Lançar Eixos Estruturais</h2>
              <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest opacity-80">BHA-GRID ENGINE PLATINUM</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex gap-4 items-start">
             <Info className="text-blue-600 shrink-0" size={18} />
             <p className="text-[10px] font-bold text-blue-900 uppercase leading-relaxed">
               Insira os espaçamentos separados por vírgula. Ex: "5, 4, 5" criará 4 eixos (0m, 5m, 9m, 14m).
             </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <Type size={12} className="text-blue-500" /> Distâncias em X (Letras A, B, C...)
              </label>
              <input 
                type="text" 
                value={xInput} 
                onChange={e => setXInput(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                placeholder="Ex: 5, 5, 4"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <Hash size={12} className="text-blue-500" /> Distâncias em Y (Números 1, 2, 3...)
              </label>
              <input 
                type="text" 
                value={yInput} 
                onChange={e => setYInput(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                placeholder="Ex: 3, 3.5, 3"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex gap-4">
             <button 
               type="button" 
               onClick={onClose}
               className="flex-1 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 border border-slate-200 hover:bg-slate-50 transition-all"
             >
               Cancelar
             </button>
             <button 
               type="submit" 
               className="flex-1 px-6 py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 group"
             >
               Gerar Grelha <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GridToolDialog;
