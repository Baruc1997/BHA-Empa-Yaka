
import React, { useMemo } from 'react';
import { BIMState, ElementType } from '../types';
import { Package, Calculator, FileText, BarChart3, TrendingUp, Layout, Grid, ShieldCheck, Download, PlusCircle } from 'lucide-react';

interface Props {
  state: BIMState;
}

const ViewStats: React.FC<Props> = ({ state }) => {
  const scheduleData = useMemo(() => {
    return state.elements.map(el => {
      const p1 = el.points[0];
      const p2 = el.points[1] || p1;
      let quantity = 0;
      let unit = 'm³';
      
      if (el.type === ElementType.WALL) {
        const length = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)) / 50;
        quantity = length * el.height * el.thickness;
      } else if (el.type === ElementType.ZONE || el.type === ElementType.SLAB) {
        quantity = Math.abs((p2.x - p1.x) * (p2.y - p1.y)) / 10000;
        unit = 'm²';
      } else if (el.type === ElementType.COLUMN) {
        quantity = 0.3 * 0.3 * el.height;
      }

      // Procura specs no materialSettings dinâmico do estado
      const spec = state.materialSettings[el.material] || { custo_base: 0 };
      const cost = quantity * spec.custo_base;

      return {
        id: el.id,
        nome: el.id,
        qtd: quantity.toFixed(2),
        preco: cost.toFixed(2),
        type: el.type,
        material: el.material,
        unit,
        zoneName: el.zoneName
      };
    });
  }, [state.elements, state.materialSettings]);

  const totalCost = scheduleData.reduce((acc, curr) => acc + parseFloat(curr.preco), 0);

  const BHA_BudgetEngine = {
    gerarExcel: (elementos: any[]) => {
      let csvContent = `data:text/csv;charset=utf-8,Elemento,Quantidade,Unidade,Custo Est. (${state.currency})\n`;
      elementos.forEach(el => {
        csvContent += `${el.nome},${el.qtd},${el.unit},${el.preco} ${state.currency}\n`;
      });
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `Orcamento_BHA_Platinum_${state.currency}.csv`);
      link.click();
    }
  };

  return (
    <div className="p-8 h-full overflow-y-auto bg-slate-50 flex flex-col gap-8 custom-scrollbar font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200 pb-8 gap-6">
        <div className="flex items-center gap-6">
          <div className="p-5 bg-gradient-to-br from-blue-900 to-blue-700 rounded-[2rem] text-white shadow-2xl shadow-blue-500/30">
            <BarChart3 size={36} />
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tighter uppercase italic text-slate-950">BHA-MIC Budget Engine</h1>
            <p className="text-[12px] font-black text-slate-400 uppercase tracking-[0.4em] flex items-center gap-2 mt-1">
              <ShieldCheck size={16} className="text-blue-600"/> Orçamentação em {state.currency}
            </p>
          </div>
        </div>
        <div className="flex gap-4">
           <button 
             onClick={() => BHA_BudgetEngine.gerarExcel(scheduleData)}
             className="bg-white border border-slate-300 px-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center gap-3 hover:bg-slate-50 shadow-lg hover:shadow-xl transition-all"
           >
             <Download size={20} className="text-blue-600" /> Exportar ({state.currency})
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
         <div className="xl:col-span-3">
            <div className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-2xl">
               <table className="w-full text-left text-[12px] border-collapse">
                  <thead>
                     <tr className="bg-slate-50 text-slate-400 uppercase font-black tracking-widest border-b border-slate-100">
                        <th className="px-10 py-6">ID / Material</th>
                        <th className="px-10 py-6 text-right">Qtd. Real</th>
                        <th className="px-10 py-6 text-right">Subtotal ({state.currency})</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                     {scheduleData.map((item, i) => (
                       <tr key={i} className="hover:bg-blue-50 transition-colors">
                          <td className="px-10 py-6">
                             <div className="flex flex-col">
                               <span className="font-black text-slate-900 text-sm tracking-tighter">{item.id}</span>
                               <span className="text-[10px] text-blue-600 font-bold uppercase">{item.material}</span>
                             </div>
                          </td>
                          <td className="px-10 py-6 text-right font-black text-slate-950">{item.qtd} {item.unit}</td>
                          <td className="px-10 py-6 text-right font-black text-blue-700 text-sm">
                             {state.currency} {parseFloat(item.preco).toLocaleString()}
                          </td>
                       </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>

         <div className="flex flex-col gap-6">
            <div className="bg-slate-950 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
               <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-blue-500 mb-4">Total ({state.currency})</h3>
               <div className="text-5xl font-black italic tracking-tighter mb-8 text-white">
                 {totalCost.toLocaleString(undefined, { minimumFractionDigits: 2 })}
               </div>
               <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-[9px] font-black text-blue-300 uppercase tracking-widest text-center">
                 Custos calculados via Material Engine
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ViewStats;
