
import React from 'react';
import { X, BookOpen, MousePointer2 as Mouse, Save, Box, MessageSquare, Printer, Zap, Command, Hand, Move, Scaling, RotateCw } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const HelpManual: React.FC<Props> = ({ onClose }) => {
  const keyboardShortcuts = [
    { key: 'W', desc: 'Ferramenta Parede (Wall)', tech: 'Inicia desenho de alvenaria técnica.' },
    { key: 'S', desc: 'Ferramenta Laje (Slab)', tech: 'Define superfícies horizontais e pavimentos.' },
    { key: 'C', desc: 'Ferramenta Pilar (Column)', tech: 'Inserção de pilar estrutural vertical.' },
    { key: 'B', desc: 'Ferramenta Viga (Beam)', tech: 'Lógica de suporte estrutural horizontal.' },
    { key: 'O', desc: 'Ferramenta Objecto (Object)', tech: 'Abre biblioteca de mobiliário BHA.' },
    { key: 'F5', desc: 'Ver em 3D', tech: 'Transição instantânea para motor orbital 3D.' },
    { key: 'F2', desc: 'Planta 2D', tech: 'Regresso à mesa de desenho técnico.' },
    { key: 'Ctrl + D', desc: 'Arrastar (Move)', tech: 'Deslocamento preciso no plano de trabalho.' },
    { key: 'Ctrl + E', desc: 'Rodar (Rotate)', tech: 'Rotação em torno de um ponto de pivot.' },
    { key: 'Ctrl + M', desc: 'Simetria (Mirror)', tech: 'Criação de espelho do elemento BIM.' },
    { key: 'Ctrl + S', desc: 'Guardar', tech: 'Exportação do projecto (.bha) e orçamento.' },
  ];

  const touchGestures = [
    { gesture: 'Toque Longo', action: 'Propriedades', icon: Hand },
    { gesture: 'Arraste (2 Dedos)', action: 'Pan (Câmara)', icon: Move },
    { gesture: 'Pinça (Pinch)', action: 'Zoom In/Out', icon: Scaling },
    { gesture: 'Rodar (2 Dedos)', action: 'Orbit (Modo 3D)', icon: RotateCw },
  ];

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="w-full max-w-4xl bg-white rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col border border-white/10">
        <div className="bg-slate-900 p-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-lg">
              <BookOpen size={24} />
            </div>
            <div>
              <h2 className="text-white text-2xl font-black uppercase tracking-tighter italic">BHA-Empa Yaka Platinum User Guide</h2>
              <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.4em]">Baruc Henriques Alfândega | BIM v2026.1</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar bg-slate-50 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-slate-900 font-black uppercase text-sm mb-6 flex items-center gap-2 border-b border-slate-200 pb-2">
              <Command size={18} className="text-blue-600" /> Atalhos de Teclado
            </h3>
            <div className="space-y-4">
              {keyboardShortcuts.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 group">
                  <div className="bg-white border border-slate-300 px-2 py-1 min-w-[60px] text-center rounded shadow-sm text-[10px] font-black group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-700 transition-all">
                    {item.key}
                  </div>
                  <div>
                    <div className="text-[11px] font-black text-slate-800">{item.desc}</div>
                    <div className="text-[9px] font-bold text-slate-400 italic leading-tight">{item.tech}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h3 className="text-slate-900 font-black uppercase text-sm mb-6 flex items-center gap-2 border-b border-slate-200 pb-2">
                <Hand size={18} className="text-blue-600" /> Gestos Touch (Móvel)
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {touchGestures.map((item, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center gap-2 hover:border-blue-300 transition-colors">
                    <item.icon size={24} className="text-blue-600" />
                    <div>
                      <div className="text-[10px] font-black text-slate-900 uppercase">{item.gesture}</div>
                      <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{item.action}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-[2rem] text-white">
               <h4 className="text-blue-400 font-black uppercase text-[10px] tracking-[0.3em] mb-3">Status de Engenharia</h4>
               <p className="text-[11px] font-bold text-slate-300 italic leading-relaxed">
                 O BHA-Empa Yaka opera em modo nativo offline com sincronização Cloud BHA. Todos os comandos ArchiCAD-style foram optimizados para velocidade de obra.
               </p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-900 flex items-center justify-between border-t border-white/10">
          <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em]">
            BARUC HENRIQUES ALFÂNDEGA - AEC UNIVERSAL SOLUTIONS
          </div>
          <div className="flex items-center gap-2 text-blue-400 font-bold text-[10px] uppercase">
            <Zap size={14} className="animate-pulse" /> Motor Platinum v2026.1 Online
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpManual;
