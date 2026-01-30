
import React from 'react';
import { Check, ShieldCheck, Zap, Globe } from 'lucide-react';

const ViewBusiness: React.FC = () => {
  const plans = [
    {
      name: 'BHA STARTER',
      price: 'Free',
      features: ['2D/3D Básico', 'Exportação Imagem', 'Biblioteca Mobiliário Standard'],
      color: 'bg-slate-100',
      button: 'Plano Atual'
    },
    {
      name: 'BHA PRO ENG',
      price: '99€/mês',
      features: ['Motor MEP Completo', 'Orçamentação em Tempo Real', 'Exportação PDF A1', 'Assinatura Digital BHA'],
      color: 'bg-white border-2 border-blue-500 shadow-2xl',
      highlight: true,
      button: 'Actualizar para Pro'
    },
    {
      name: 'BHA ENTERPRISE',
      price: 'Sob Consulta',
      features: ['Realidade Aumentada ilimitada', 'Modo Multijogador (BHA-Sync)', 'API de Integração', 'Suporte Prioritário Baruc'],
      color: 'bg-slate-900 text-white',
      button: 'Contactar Baruc'
    }
  ];

  return (
    <div className="w-full h-full bg-slate-50 overflow-y-auto p-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic mb-4">Gestão de Licenças BHA-MIC</h1>
          <p className="text-slate-500 font-bold uppercase text-[12px] tracking-widest">Aumente o poder de fogo da sua engenharia com o ecossistema SaaS de Baruc Alfândega</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div key={i} className={`p-8 rounded-[2rem] flex flex-col ${plan.color} relative overflow-hidden group`}>
              {plan.highlight && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white px-6 py-2 text-[10px] font-black uppercase rounded-bl-2xl">Mais Popular</div>
              )}
              <h3 className="text-xl font-black mb-2 uppercase tracking-tighter">{plan.name}</h3>
              <div className="text-4xl font-black mb-8">{plan.price}</div>
              <div className="flex-1 space-y-4 mb-10">
                {plan.features.map(f => (
                  <div key={f} className="flex items-center gap-3 text-[11px] font-bold">
                    <Check size={14} className="text-blue-500" /> {f}
                  </div>
                ))}
              </div>
              <button className={`w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 ${
                plan.highlight ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'bg-slate-200 text-slate-900'
              }`}>
                {plan.button}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 bg-white rounded-[2.5rem] border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
              <ShieldCheck size={32} />
            </div>
            <div>
              <h4 className="font-black text-xl uppercase tracking-tighter italic">Segurança de Baruc H. Alfândega</h4>
              <p className="text-slate-400 text-sm font-medium">Todos os pagamentos e licenças são protegidos por criptografia militar BHA-NET.</p>
            </div>
          </div>
          <div className="flex gap-4">
             <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 border border-slate-200 px-4 py-2 rounded-full"><Globe size={12}/> MZ/PT/EU</div>
             <div className="flex items-center gap-2 text-[10px] font-black text-blue-600 bg-blue-50 px-4 py-2 rounded-full"><Zap size={12}/> Instant Sync</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewBusiness;
