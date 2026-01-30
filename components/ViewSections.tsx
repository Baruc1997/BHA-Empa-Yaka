
import React, { useMemo } from 'react';
/* BHA_MATERIAL_SPECS is now correctly exported from ../types */
import { BIMState, ElementType, BuildingElement, BHA_MATERIAL_SPECS } from '../types';

interface Props {
  state: BIMState;
}

// BHA_SectionEngine logic
const BHA_SectionEngine = {
  gerarCorte: (linhaDeCorte: any, elementos: BuildingElement[]) => {
    // For demonstration, we assume a vertical cut line at X=500
    // Real math would check for intersections between segments
    return elementos.filter(el => {
      if (el.type === ElementType.WALL) {
        const x1 = Math.min(el.points[0].x, el.points[1].x);
        const x2 = Math.max(el.points[0].x, el.points[1].x);
        return x1 <= 500 && x2 >= 500;
      }
      return false;
    }).map(el => ({
      id: el.id,
      tipo: el.type,
      altura: el.height,
      posicaoY: el.elevation || 0,
      material: el.material,
      thickness: el.thickness
    }));
  }
};

const ViewSections: React.FC<Props> = ({ state }) => {
  const elementsInCut = useMemo(() => BHA_SectionEngine.gerarCorte({ x: 500 }, state.elements), [state.elements]);
  
  return (
    <div className="w-full h-full flex flex-col p-8 bg-slate-100 overflow-auto no-print">
      <div className="bg-white border-2 border-slate-900 p-16 shadow-2xl relative max-w-6xl mx-auto w-full min-h-[700px] flex flex-col">
        {/* Margem Técnica */}
        <div className="absolute inset-4 border-4 border-slate-100 pointer-events-none" />
        
        <div className="mb-10 border-b-4 border-slate-900 pb-4 flex justify-between items-end">
          <div>
            <h3 className="text-3xl font-black tracking-tighter uppercase italic">CORTE TRANSVERSAL S-01 (PLATINUM)</h3>
            <p className="text-xs font-bold text-blue-600 mt-1 uppercase tracking-widest">BHA-MIC SECTION ENGINE v2026.1</p>
          </div>
          <div className="text-right">
            <span className="text-sm font-black font-mono bg-slate-900 text-white px-3 py-1">ESC 1:25</span>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center relative">
          <svg viewBox="0 0 1000 500" className="w-full h-auto drop-shadow-sm">
            {/* Ground Line */}
            <rect x="0" y="400" width="1000" height="100" fill="#f1f5f9" />
            <line x1="0" y1="400" x2="1000" y2="400" stroke="#000" strokeWidth="3" />
            
            {/* Dynamic Elements Rendering */}
            {elementsInCut.map((el, idx) => {
              const xPos = 200 + (idx * 200); // Distributed for visualization
              const h = el.altura * 80; // Scale height for drawing
              const yBase = 400 - (el.posicaoY * 80);
              
              return (
                <g key={el.id} className="group">
                  {/* Element Block */}
                  <rect 
                    x={xPos} y={yBase - h} width={30} height={h} 
                    fill="#e2e8f0" stroke="#000" strokeWidth="2" 
                  />
                  
                  {/* Hatching for material */}
                  <pattern id={`hatch-${el.id}`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="5" stroke="#94a3b8" strokeWidth="1" />
                  </pattern>
                  <rect x={xPos} y={yBase - h} width={30} height={h} fill={`url(#hatch-${el.id})`} opacity="0.3" />
                  
                  {/* Annotations */}
                  <text x={xPos + 40} y={yBase - h / 2} className="text-[10px] font-black uppercase tracking-tighter fill-slate-900">
                    {el.id} ({el.material})
                  </text>
                  <text x={xPos + 40} y={yBase - h / 2 + 12} className="text-[8px] font-bold fill-blue-600 uppercase">
                    H={el.altura}m | E={el.thickness}m
                  </text>
                </g>
              );
            })}

            {/* Foundations */}
            <path d="M190 400 L240 400 L215 440 Z" fill="none" stroke="#000" strokeWidth="2" />
            <path d="M740 400 L790 400 L765 440 Z" fill="none" stroke="#000" strokeWidth="2" />

            {/* Technical Labels */}
            <g className="font-mono text-[10px] fill-slate-400">
               <text x="10" y="390">NÍVEL TERRENO 0.00</text>
               <text x="10" y="100">COTA CORONAMENTO +3.00</text>
            </g>
          </svg>
        </div>

        {/* Legend Panel */}
        <div className="mt-12 grid grid-cols-4 gap-6 text-[11px] border-t-2 border-slate-900 pt-6 font-bold uppercase tracking-tight">
          <LegendItem num="01" title="Alvenaria" desc="Tijolo cerâmico (20cm)" />
          <LegendItem num="02" title="Cobertura" desc="Chapa sanduíche térmica" />
          <LegendItem num="03" title="Viga" desc="Betão armado C25/30" />
          <LegendItem num="04" title="Autor" desc="Baruc Henriques Alfândega" />
        </div>
      </div>
    </div>
  );
};

const LegendItem = ({ num, title, desc }: { num: string, title: string, desc: string }) => (
  <div className="animate-in fade-in slide-in-from-bottom-2">
    <div className="flex items-center gap-2 mb-1">
      <span className="w-5 h-5 bg-slate-900 text-white flex items-center justify-center text-[10px] rounded-sm font-black">{num}</span>
      <span className="text-slate-900 font-black">{title}</span>
    </div>
    <div className="text-slate-400 font-bold ml-7 lowercase italic">{desc}</div>
  </div>
);

export default ViewSections;
