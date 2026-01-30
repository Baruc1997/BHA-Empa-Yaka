
import React, { useMemo } from 'react';
import { BIMState, ElementType, MaterialKey } from '../types';
import { Layout, Zap, Shield, Sparkles, Scissors, Eye, Maximize2, Hash, Type, Ruler } from 'lucide-react';

interface Props {
  state: BIMState;
  onRender: () => void;
  setState: React.Dispatch<React.SetStateAction<BIMState>>;
}

const PropertiesPanel: React.FC<Props> = ({ state, onRender, setState }) => {
  const selectedIds = state.selectedIds;
  const isMultiSelect = selectedIds.length > 1;
  const firstSelected = state.elements.find(el => el.id === selectedIds[0]);

  const updateSelected = (key: string, value: any) => {
    if (selectedIds.length === 0) return;
    setState(s => ({
      ...s,
      elements: s.elements.map(el => 
        selectedIds.includes(el.id) ? { ...el, [key]: value } : el
      )
    }));
  };

  const stats = useMemo(() => {
    if (!firstSelected || isMultiSelect || firstSelected.type === ElementType.TEXT || firstSelected.type === ElementType.DIMENSION) return null;
    const spec = state.materialSettings[firstSelected.material];
    const p1 = firstSelected.points[0];
    const p2 = firstSelected.points[1] || p1;
    const length = firstSelected.width || Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)) / 50 || 0.4;
    const volume = (firstSelected.type === ElementType.COLUMN) 
      ? (0.3 * 0.3 * firstSelected.height)
      : (length * firstSelected.height * firstSelected.thickness);
    const weight = volume * spec.densidade;
    
    return {
      weight: weight.toLocaleString(undefined, { maximumFractionDigits: 0 }),
      fire: spec.fogo,
      cost: spec.custo_base
    };
  }, [firstSelected, isMultiSelect, state.materialSettings]);

  // Se o elemento selecionado for TEXTO
  if (firstSelected?.type === ElementType.TEXT) {
    return (
      <div className="flex flex-col bg-white border border-cyan-200 rounded-xl shadow-lg p-4 text-[10px] animate-in slide-in-from-right duration-300">
        <h4 className="font-black text-cyan-700 uppercase flex items-center gap-2 mb-4 border-b border-cyan-50 pb-2 italic tracking-tighter">
          <Type size={14} /> Texto Explicativo (T)
        </h4>
        <div className="space-y-4">
          <div className="bg-cyan-50 p-3 rounded-lg border border-cyan-100">
             <label className="text-[8px] text-cyan-600 font-black uppercase tracking-widest mb-1.5 block">Conteúdo do Texto</label>
             <textarea 
              rows={3}
              value={firstSelected.text || ""} 
              onChange={(e) => updateSelected('text', e.target.value)}
              className="w-full bg-white border border-cyan-200 p-2 rounded-md font-bold text-slate-800 focus:ring-2 focus:ring-cyan-400 outline-none text-[11px] resize-none"
              placeholder="Digite o texto aqui..."
             />
          </div>
          <div className="flex justify-between items-center text-[9px] text-slate-400 font-black uppercase italic p-1">
             <span className="flex items-center gap-1"><Maximize2 size={10} /> Escala Real</span>
             <span>Layer: {firstSelected.layer}</span>
          </div>
        </div>
      </div>
    );
  }

  // Se for COTA (DIMENSION)
  if (firstSelected?.type === ElementType.DIMENSION) {
    const p1 = firstSelected.points[0];
    const p2 = firstSelected.points[1];
    const dist = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)) / 50;
    
    return (
      <div className="flex flex-col bg-white border border-cyan-200 rounded-xl shadow-lg p-4 text-[10px] animate-in slide-in-from-right duration-300">
        <h4 className="font-black text-cyan-700 uppercase flex items-center gap-2 mb-4 border-b border-cyan-50 pb-2 italic tracking-tighter">
          <Ruler size={14} /> Propriedades da Cota (D)
        </h4>
        <div className="space-y-3">
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex justify-between items-center">
             <span className="text-slate-400 font-black uppercase tracking-widest text-[8px]">Comprimento Medido</span>
             <span className="text-cyan-600 font-black text-sm">{dist.toFixed(3)} m</span>
          </div>
          <div className="p-2 border border-slate-100 rounded text-center opacity-60">
             <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest">A cota é atualizada dinamicamente ao mover os pontos no plano 2D.</p>
          </div>
        </div>
      </div>
    );
  }

  // Se o elemento selecionado for uma SECÇÃO
  if (firstSelected?.type === ElementType.SECTION) {
    return (
      <div className="flex flex-col bg-white border border-purple-200 rounded-xl shadow-lg p-4 text-[10px] animate-in slide-in-from-right duration-300">
        <h4 className="font-black text-purple-700 uppercase flex items-center gap-2 mb-4 border-b border-purple-50 pb-2 italic tracking-tighter">
          <Scissors size={14} /> Definições de Secção (X)
        </h4>

        <div className="space-y-4">
          <div className="bg-purple-50 p-3 rounded-lg border border-purple-100">
             <div className="text-[8px] text-purple-400 font-black uppercase tracking-widest mb-1.5 flex items-center gap-2">
               <Hash size={10} /> Identificação do Corte
             </div>
             <input 
              type="text"
              value={firstSelected.sectionLabel || "S-01"} 
              onChange={(e) => updateSelected('sectionLabel', e.target.value)}
              className="w-full bg-white border border-purple-200 p-2 rounded-md font-black text-purple-900 focus:ring-2 focus:ring-purple-400 outline-none text-[11px]"
              placeholder="Ex: S-01, AA..."
             />
          </div>

          <div className="space-y-2">
             <div className="flex justify-between items-center text-[8px] text-slate-400 font-black uppercase tracking-widest">
               <div className="flex items-center gap-2"><Eye size={10} /> Profundidade de Vista</div>
               <span className="text-purple-600 font-mono">{(firstSelected.sectionDepth || 5).toFixed(1)}m</span>
             </div>
             <input 
              type="range" min="0" max="50" step="0.5"
              value={firstSelected.sectionDepth || 5} 
              onChange={(e) => updateSelected('sectionDepth', parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
             />
          </div>

          <div className="space-y-1">
            <div className="text-[8px] text-slate-400 font-black uppercase tracking-widest mb-1 flex items-center gap-2">
              <Maximize2 size={10} /> Estilo do Marcador
            </div>
            <select 
              value={firstSelected.markerStyle || 'Archi'}
              onChange={(e) => updateSelected('markerStyle', e.target.value)}
              className="w-full bg-slate-50 p-2 rounded-md font-bold text-slate-700 border border-slate-200 outline-none text-[10px]"
            >
              <option value="Archi">ArchiCAD Platinum</option>
              <option value="Triangle">Triangular Simples</option>
              <option value="Simple">Linha Tracejada</option>
            </select>
          </div>

          <button 
            onClick={onRender}
            className="w-full mt-2 bg-purple-700 text-white py-2.5 rounded-lg font-black uppercase hover:bg-purple-800 transition-all flex items-center justify-center gap-2 text-[9px] tracking-widest shadow-md shadow-purple-500/20"
          >
            GERAR CORTE TÉCNICO
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-white border border-gray-300 rounded shadow-sm p-3 text-[10px]">
      <h4 className="font-bold text-gray-500 uppercase flex items-center gap-2 mb-3 border-b pb-1">
        <Layout size={12} /> {isMultiSelect ? `Definições (${selectedIds.length} elementos)` : 'Propriedades AEC'}
      </h4>

      {selectedIds.length === 0 ? (
        <div className="text-center py-4 text-gray-400 italic font-medium uppercase">
          Seleção Vazia
        </div>
      ) : (
        <div className="space-y-3">
          {!isMultiSelect && (
            <div className="flex justify-between items-center">
              <span className="text-gray-400 font-bold uppercase">ID:</span> 
              <b className="text-blue-700 font-mono">{firstSelected?.id}</b>
            </div>
          )}
          
          <div className="grid grid-cols-2 gap-2">
             <div className="bg-gray-50 p-2 rounded border border-gray-200">
               <div className="text-[7px] text-gray-400 font-bold uppercase mb-1">Altura (m)</div>
               <input 
                type="number" step="0.1"
                value={firstSelected?.height || 0} 
                onChange={(e) => updateSelected('height', parseFloat(e.target.value))}
                className="w-full bg-transparent font-bold text-gray-800 focus:outline-none"
               />
             </div>
             <div className="bg-gray-50 p-2 rounded border border-gray-200">
               <div className="text-[7px] text-gray-400 font-bold uppercase mb-1">Espessura (m)</div>
               <input 
                type="number" step="0.05"
                value={firstSelected?.thickness || 0} 
                onChange={(e) => updateSelected('thickness', parseFloat(e.target.value))}
                className="w-full bg-transparent font-bold text-gray-800 focus:outline-none"
               />
             </div>
          </div>

          <div className="space-y-1">
            <div className="text-[7px] text-gray-400 font-bold uppercase">Material de Projecto</div>
            <select 
              value={firstSelected?.material}
              onChange={(e) => updateSelected('material', e.target.value as MaterialKey)}
              className="w-full bg-gray-100 p-1 rounded font-bold text-gray-700 border border-gray-200 outline-none"
            >
              {(Object.keys(state.materialSettings) as MaterialKey[]).map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          
          {stats && !isMultiSelect && (
            <div className="pt-2 space-y-1.5 border-t border-gray-100 opacity-80">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 flex items-center gap-1"><Zap size={10} className="text-amber-500"/> Massa:</span> 
                <b className="text-gray-800">{stats.weight} kg</b>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 flex items-center gap-1"><Shield size={10} className="text-green-600"/> Fogo:</span> 
                <b className="text-green-700 font-black">{stats.fire}</b>
              </div>
              <div className="flex justify-between items-center bg-blue-50 p-1.5 rounded">
                <span className="text-blue-700 font-black uppercase text-[8px]">Preço Un:</span> 
                <b className="text-blue-900">{stats.cost} {state.currency}</b>
              </div>
            </div>
          )}

          <button 
            onClick={onRender}
            className="w-full mt-2 bg-slate-900 text-white py-2 rounded font-black uppercase hover:bg-blue-600 transition-all flex items-center justify-center gap-2 text-[9px] tracking-widest"
          >
            <Sparkles size={12} /> RE-PROCESSAR BIM
          </button>
        </div>
      )}
    </div>
  );
};

export default PropertiesPanel;
