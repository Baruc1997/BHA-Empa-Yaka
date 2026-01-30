
import React, { useState } from 'react';
import { Layout, ShieldCheck, X, Save, Coins, Database, PenTool, RefreshCw, Search, Plus, Trash2, Palette } from 'lucide-react';
import { BIMState, MaterialKey, MaterialSpecs } from '../types';

interface Props {
  state: BIMState;
  setState: React.Dispatch<React.SetStateAction<BIMState>>;
  onClose: () => void;
}

const WORLD_CURRENCIES = [
  { code: 'MZN', symbol: 'MT', name: 'Metical Moçambicano' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'USD', symbol: '$', name: 'Dólar Americano' },
  { code: 'AOA', symbol: 'Kz', name: 'Kwanza Angolano' },
  { code: 'BRL', symbol: 'R$', name: 'Real Brasileiro' },
  { code: 'ZAR', symbol: 'R', name: 'Rand Sul-Africano' },
  { code: 'GBP', symbol: '£', name: 'Libra Esterlina' },
  { code: 'JPY', symbol: '¥', name: 'Iene Japonês' },
  { code: 'CHF', symbol: 'CHF', name: 'Franco Suíço' },
  { code: 'CAD', symbol: 'CA$', name: 'Dólar Canadiano' },
  { code: 'AUD', symbol: 'AU$', name: 'Dólar Australiano' },
  { code: 'CNY', symbol: '¥', name: 'Yuan Chinês' },
  { code: 'CVE', symbol: 'Esc', name: 'Escudo Caboverdiano' },
  { code: 'STN', symbol: 'Db', name: 'Dobra de São Tomé' },
  { code: 'INR', symbol: '₹', name: 'Rupia Indiana' },
].sort((a, b) => a.name.localeCompare(b.name));

const AdminPanel: React.FC<Props> = ({ state, setState, onClose }) => {
  const [editingMaterial, setEditingMaterial] = useState<MaterialKey | null>(null);
  const [newMaterialName, setNewMaterialName] = useState('');

  const updateCurrency = (newCurrency: string) => {
    setState(prev => ({ 
      ...prev, 
      currency: newCurrency, 
      currentCommand: `FINANCEIRO: Unidade monetária alterada para ${newCurrency}` 
    }));
  };

  const updateMaterialProperty = (mat: MaterialKey, prop: keyof MaterialSpecs, value: any) => {
    setState(prev => ({
      ...prev,
      materialSettings: {
        ...prev.materialSettings,
        [mat]: {
          ...prev.materialSettings[mat],
          [prop]: value
        }
      }
    }));
  };

  const addNewMaterial = () => {
    if (!newMaterialName || state.materialSettings[newMaterialName]) return;
    
    setState(prev => ({
      ...prev,
      materialSettings: {
        ...prev.materialSettings,
        [newMaterialName]: {
          resistencia: "N/A",
          densidade: 1000,
          condutividade: "1.0 W/mK",
          custo_base: 10.00,
          fogo: "N/A",
          color: "#cccccc"
        }
      },
      currentCommand: `ADMIN: Novo material "${newMaterialName}" adicionado.`
    }));
    setEditingMaterial(newMaterialName);
    setNewMaterialName('');
  };

  const deleteMaterial = (mat: MaterialKey) => {
    setState(prev => {
      const newSettings = { ...prev.materialSettings };
      delete newSettings[mat];
      return {
        ...prev,
        materialSettings: newSettings,
        currentCommand: `ADMIN: Material "${mat}" removido.`
      };
    });
  };

  return (
    <div className="p-4 md:p-10 h-full w-full flex items-center justify-center bg-slate-900/10 backdrop-blur-sm overflow-hidden animate-in fade-in duration-300">
      <div className="w-full max-w-6xl bg-white rounded-[3rem] shadow-[0_50px_150px_rgba(0,0,0,0.5)] flex flex-col h-full max-h-[90vh] border border-slate-200">
        
        <div className="bg-slate-950 p-8 flex flex-col md:flex-row justify-between items-center text-white rounded-t-[3rem] gap-6">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-blue-600 rounded-3xl shadow-lg shadow-blue-500/20">
              <ShieldCheck size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black uppercase italic tracking-tighter">Terminal Administrativo Platinum</h2>
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.5em]">Baruc Henriques Alfândega • Gestão Global</p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-2 rounded-2xl flex items-center gap-3">
            <Coins size={18} className="text-amber-500 ml-2" />
            <select 
              value={state.currency} 
              onChange={(e) => updateCurrency(e.target.value)}
              className="bg-transparent text-[12px] font-black uppercase outline-none cursor-pointer py-1 pr-4"
            >
              {WORLD_CURRENCIES.map(c => <option key={c.code} value={c.code} className="bg-slate-900">{c.code} - {c.name}</option>)}
            </select>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-12 space-y-12 custom-scrollbar">
          
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
               <div className="flex items-center gap-4">
                 <Database className="text-blue-600" size={24} />
                 <h3 className="text-xl font-black uppercase italic text-slate-800">Editor de Materiais & Biblioteca</h3>
               </div>
               <div className="flex gap-2">
                 <input 
                   type="text" 
                   placeholder="Nome do novo material..."
                   value={newMaterialName}
                   onChange={(e) => setNewMaterialName(e.target.value)}
                   className="bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-[11px] font-bold focus:ring-2 focus:ring-blue-500 outline-none w-48"
                 />
                 <button 
                   onClick={addNewMaterial}
                   className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2 px-4 text-[10px] font-black uppercase"
                 >
                   <Plus size={16} /> Novo
                 </button>
               </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.keys(state.materialSettings).map((mat) => {
                const spec = state.materialSettings[mat];
                const isEditing = editingMaterial === mat;

                return (
                  <div key={mat} className={`p-6 rounded-[2rem] border transition-all duration-300 relative ${isEditing ? 'border-blue-500 bg-blue-50/20 shadow-xl' : 'border-slate-100 bg-white hover:border-slate-200 shadow-sm'}`}>
                    <div className="flex justify-between items-start mb-6">
                       <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-xl shadow-inner relative overflow-hidden border border-slate-200" style={{ backgroundColor: spec.color }}>
                            {isEditing && (
                              <input 
                                type="color" 
                                value={spec.color} 
                                onChange={(e) => updateMaterialProperty(mat, 'color', e.target.value)}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                              />
                            )}
                         </div>
                         <div className="flex flex-col">
                            <span className="font-black text-[12px] uppercase text-slate-900 leading-tight">{mat}</span>
                            <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{spec.resistencia}</span>
                         </div>
                       </div>
                       <div className="flex gap-1">
                         <button onClick={() => setEditingMaterial(isEditing ? null : mat)} className={`p-2 rounded-lg transition-colors ${isEditing ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400 hover:text-blue-600'}`}>
                           {isEditing ? <Save size={14} /> : <PenTool size={14} />}
                         </button>
                         <button onClick={() => deleteMaterial(mat)} className="p-2 bg-slate-100 text-slate-400 hover:text-red-600 rounded-lg transition-colors">
                           <Trash2 size={14} />
                         </button>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                       <div className="space-y-1">
                          <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Custo Base ({state.currency})</label>
                          <input 
                            type="number"
                            disabled={!isEditing}
                            value={spec.custo_base}
                            onChange={(e) => updateMaterialProperty(mat, 'custo_base', parseFloat(e.target.value))}
                            className={`w-full p-3 rounded-xl font-black text-xs outline-none ${isEditing ? 'bg-white border-2 border-blue-200 shadow-inner' : 'bg-slate-50 text-slate-600'}`}
                          />
                       </div>
                       
                       {isEditing && (
                         <div className="grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2">
                            <div className="space-y-1">
                               <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Densidade</label>
                               <input 
                                 type="number"
                                 value={spec.densidade}
                                 onChange={(e) => updateMaterialProperty(mat, 'densidade', parseFloat(e.target.value))}
                                 className="w-full p-2.5 rounded-xl bg-white border border-blue-100 font-bold text-[10px]"
                               />
                            </div>
                            <div className="space-y-1">
                               <label className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Fogo</label>
                               <input 
                                 type="text"
                                 value={spec.fogo}
                                 onChange={(e) => updateMaterialProperty(mat, 'fogo', e.target.value)}
                                 className="w-full p-2.5 rounded-xl bg-white border border-blue-100 font-bold text-[10px]"
                               />
                            </div>
                         </div>
                       )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-slate-900 p-8 rounded-[2.5rem] text-white flex items-center justify-between border border-white/5">
             <div className="flex gap-6 items-center">
                <div className="p-4 bg-blue-600/20 rounded-2xl border border-blue-500/30">
                  <RefreshCw className="text-blue-400" size={24} />
                </div>
                <div>
                   <h4 className="font-black uppercase italic tracking-tighter">Sincronização de Projecto</h4>
                   <p className="text-[11px] text-slate-400 uppercase font-bold tracking-widest mt-1">Todos os materiais criados estarão disponíveis no painel de propriedades do modelo BIM.</p>
                </div>
             </div>
          </section>
        </div>

        <div className="h-20 flex items-center justify-between px-12 border-t border-slate-100 bg-slate-50 rounded-b-[3rem]">
           <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">BHA-PLATINUM Terminal | Master Access</div>
           <button 
             onClick={onClose}
             className="px-10 py-3 bg-slate-950 text-white font-black rounded-2xl text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-slate-950/20"
           >
             Sair do Terminal
           </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
