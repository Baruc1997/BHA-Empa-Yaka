
import React, { useState } from 'react';
import { X, FilePlus, MapPin, Target, Ruler, ShieldCheck, User, Briefcase, ChevronRight } from 'lucide-react';

interface Props {
  onClose: () => void;
  onSubmit: (data: any) => void;
}

const ProjectRegistration: React.FC<Props> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    clientName: '',
    nif: '',
    address: '',
    type: 'Residencial Platinum',
    area: '',
    status: 'Estudo Prévio'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-slate-950/90 backdrop-blur-xl p-4 animate-in fade-in duration-300">
      <div className="max-w-2xl w-full bg-white shadow-[0_50px_100px_rgba(0,0,0,0.6)] rounded-[3rem] overflow-hidden border border-white/20 font-sans flex flex-col max-h-[90vh]">
        
        {/* Header Platinum */}
        <div className="bg-[#0d1117] p-8 text-white flex justify-between items-center relative overflow-hidden shrink-0">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#22d3ee 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <div className="relative z-10 flex items-center gap-5">
            <div className="p-4 bg-cyan-600 rounded-2xl shadow-lg shadow-cyan-500/20">
              <FilePlus size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-black uppercase italic tracking-tighter">Novo Projecto AEC</h2>
              <p className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.4em] italic mt-1">BHA-Empa Yaka Platinum Core</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-white transition-all z-20">
            <X size={24} />
          </button>
        </div>

        <form className="flex-1 overflow-y-auto p-8 md:p-12 space-y-10 custom-scrollbar" onSubmit={handleSubmit}>
          
          {/* Seção Cliente */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
              <User size={18} className="text-cyan-600" />
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">Entidade & Cliente</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nome da Entidade</label>
                <input 
                  type="text" required
                  value={formData.clientName}
                  onChange={e => setFormData({...formData, clientName: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold text-sm focus:ring-2 focus:ring-cyan-500 outline-none transition-all"
                  placeholder="Ex: Investimentos Platinum Lda" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">NIF / Registo Comercial</label>
                <input 
                  type="text"
                  value={formData.nif}
                  onChange={e => setFormData({...formData, nif: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold text-sm focus:ring-2 focus:ring-cyan-500 outline-none transition-all"
                  placeholder="000 000 000" 
                />
              </div>
            </div>
          </div>

          {/* Seção Obra */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
              <Briefcase size={18} className="text-cyan-600" />
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-800">Especificações Técnicas</h3>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <MapPin size={12} /> Localização do Empreendimento
                </label>
                <input 
                  type="text" required
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold text-sm focus:ring-2 focus:ring-cyan-500 outline-none transition-all"
                  placeholder="Rua, Cidade, Província..."
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tipologia</label>
                  <select 
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold text-xs focus:ring-2 focus:ring-cyan-500 outline-none appearance-none"
                  >
                    <option>Residencial Platinum</option>
                    <option>Infraestrutura Rodoviária</option>
                    <option>Complexo Industrial</option>
                    <option>Torre Corporativa</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Área (m²)</label>
                  <input 
                    type="number"
                    value={formData.area}
                    onChange={e => setFormData({...formData, area: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Fase Actual</label>
                  <select 
                    value={formData.status}
                    onChange={e => setFormData({...formData, status: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold text-xs focus:ring-2 focus:ring-cyan-500 outline-none appearance-none"
                  >
                    <option>Estudo Prévio</option>
                    <option>Licenciamento</option>
                    <option>Execução / Obra</option>
                    <option>Concluído</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-cyan-50 border border-cyan-100 p-6 rounded-[2rem] flex items-center justify-between">
             <div className="flex items-center gap-4">
               <ShieldCheck className="text-cyan-600" size={24} />
               <div>
                 <p className="text-[11px] font-black uppercase text-slate-800 tracking-widest leading-none mb-1">Responsável AEC</p>
                 <p className="text-[10px] font-bold text-cyan-700 italic">Baruc Henriques Alfândega</p>
               </div>
             </div>
             <div className="text-right hidden sm:block">
               <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Protocolo BIM</p>
               <p className="text-[9px] font-bold text-slate-500">ISO 19650 Compliance</p>
             </div>
          </div>
        </form>

        {/* Footer Actions */}
        <div className="p-8 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row gap-4 shrink-0">
          <button 
            type="button" 
            onClick={onClose}
            className="flex-1 py-4 bg-white border border-slate-200 text-slate-600 font-black uppercase tracking-widest text-[10px] rounded-2xl hover:bg-slate-100 transition-all active:scale-95"
          >
            Cancelar Registo
          </button>
          <button 
            type="button" 
            onClick={handleSubmit}
            className="flex-[1.5] py-4 bg-[#0d1117] text-white font-black uppercase tracking-widest text-[11px] rounded-2xl hover:bg-cyan-600 transition-all shadow-xl shadow-slate-900/20 flex items-center justify-center gap-3 active:scale-95 group"
          >
            Validar & Criar Projecto <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectRegistration;
