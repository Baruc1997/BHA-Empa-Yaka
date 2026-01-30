
import React from 'react';
import { BIMState } from '../types';
import View2D from './View2D';
import { ShieldCheck, Zap } from 'lucide-react';

interface Props {
  state: BIMState;
}

const ViewLayout: React.FC<Props> = ({ state }) => {
  return (
    <div className="w-full h-full bg-slate-200 overflow-auto p-12 flex items-center justify-center no-print">
      <div id="bha-print-sheet" className="w-[1189px] h-[841px] bg-white shadow-2xl border-[10px] border-slate-100 flex flex-col relative shrink-0">
        <div className="absolute inset-8 border border-slate-300 pointer-events-none" />
        <div className="flex-1 p-20 flex flex-col relative">
          <div className="border-b-4 border-slate-900 pb-4 mb-12 flex justify-between items-end">
            <div>
              <h1 className="text-6xl font-black italic tracking-tighter uppercase">DOSSIER TÉCNICO EMPA YAKA</h1>
              <p className="text-sm font-black text-blue-600 uppercase tracking-[0.5em] mt-3">PROJETISTA MASTER: BARUC HENRIQUES ALFÂNDEGA</p>
            </div>
            <div className="text-right flex flex-col items-end">
              <span className="bg-slate-900 text-white px-8 py-3 font-black text-2xl italic shadow-lg">ESC 1:50</span>
              <span className="text-[10px] font-bold text-slate-400 mt-2 uppercase">Certificação AEC • Moeda: {state.currency}</span>
            </div>
          </div>
          <div className="flex-1 border-2 border-dashed border-slate-200 relative flex items-center justify-center bg-slate-50/50">
             <div className="w-[90%] h-[90%] relative">
                <View2D state={state} setState={() => {}} selectedTool={state.elements[0]?.type || 'WALL' as any} onMouseMove={() => {}} />
                <div className="absolute top-4 left-4 bg-white/90 p-4 border border-slate-900 text-[10px] font-black uppercase shadow-sm">
                   <div className="flex items-center gap-2 mb-1"><Zap size={12} className="text-blue-600"/> STATUS: FINALIZADO</div>
                   <div>ORÇAMENTO BASE: {state.currency}</div>
                </div>
             </div>
          </div>
        </div>
        <div className="absolute bottom-10 right-10 w-[450px] bg-white border-4 border-slate-900 p-8 flex flex-col gap-6 shadow-2xl">
          <div className="flex justify-between items-start">
             <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-4xl shadow-xl shadow-blue-500/20">B</div>
             <div className="text-right">
                <h3 className="text-2xl font-black italic tracking-tighter">BHA-Empa Yaka</h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Universal AEC Engine</p>
             </div>
          </div>
          <div className="grid grid-cols-1 divide-y divide-slate-200 border-t border-slate-300 pt-4 text-[10px] uppercase font-black text-slate-700">
             <div className="py-2.5 flex justify-between items-center">
                <span>AUTOR / ADMIN:</span>
                <span className="text-slate-900 font-black italic">BARUC HENRIQUES ALFÂNDEGA</span>
             </div>
             <div className="py-2.5 flex justify-between items-center">
                <span>PROJECTO:</span>
                <span className="text-slate-900">{state.activeView}</span>
             </div>
             <div className="py-2.5 flex justify-between items-center">
                <span>FINANCEIRO:</span>
                <span className="text-blue-600 font-black uppercase">MOEDA {state.currency} ACTIVA</span>
             </div>
             <div className="py-2.5 flex justify-between items-center">
                <span>CÓDIGO ALVARÁ:</span>
                <span className="text-blue-600 font-black">BHA-ADMIN-2026-XPT</span>
             </div>
          </div>
          <div className="mt-4 pt-6 border-t-4 border-blue-600 flex items-center justify-between">
             <div className="flex flex-col items-start">
                <span className="text-[8px] font-black text-slate-400 mb-1">ASSINATURA DIGITAL VALIDADA</span>
                <div className="flex items-center gap-2 text-blue-900 font-black text-[12px] italic">
                   <ShieldCheck size={18} className="text-blue-600" /> MASTER ACCESS GRANTED
                </div>
             </div>
             <div className="text-right">
                <p className="text-[9px] font-black text-slate-400 tracking-[0.4em] uppercase">FOLHA 01/01</p>
             </div>
          </div>
        </div>
      </div>
      <button 
        onClick={() => window.print()}
        className="fixed bottom-12 right-12 bg-slate-950 text-white px-10 py-5 rounded-[2rem] font-black uppercase tracking-widest shadow-2xl hover:scale-110 active:scale-95 transition-all z-[100] border border-white/20"
      >
        Imprimir Dossier Técnico
      </button>
    </div>
  );
};

export default ViewLayout;
