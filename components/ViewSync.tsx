
import React, { useState, useEffect, useRef } from 'react';
import { Users, MessageSquare, ShieldCheck, Share2, AlertCircle, Send, Lock, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { BIMState } from '../types';

interface Message {
  id: number;
  user: string;
  time: string;
  message: string;
  self?: boolean;
  isAi?: boolean;
  errorId?: string;
  reservation?: string;
  isError?: boolean;
}

// Defined the Props interface for the component
interface Props {
  state: BIMState;
  onHighlight: (id: string) => void;
}

const ViewSync: React.FC<Props> = ({ state, onHighlight }) => {
  const [msgInput, setMsgInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, user: "Eng. André Silva", time: "14:20", message: "Baruc, a Parede PAR-001 está a intersetar o pilar estrutural. Podes verificar?", errorId: "PAR-001" },
    { id: 2, user: "Baruc H. Alfândega", time: "14:25", message: "Correto André. Vou destacar o erro no motor BHA-Empa Yaka para correção imediata.", self: true },
    { id: 3, user: "Arq. Maria Santos", time: "14:28", message: "Reservando Viga V-12 para ajuste de cota.", reservation: "V-12" }
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isAiLoading]);

  const askBhaAi = async (userQuery: string) => {
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const projectContext = state.elements.map(el => ({
        id: el.id,
        type: el.type,
        material: el.material,
        height: el.height,
        area: el.area,
        isError: el.isError
      }));

      const systemPrompt = `Você é o BHA-Empa Yaka Platinum AI Assistant, um Engenheiro Sénior de BIM e Estruturas. 
      Sua missão é auxiliar Baruc Henriques Alfândega e sua equipa técnica.
      Analise os dados do projeto fornecidos e responda com precisão técnica absoluta.
      Use terminologia profissional de AEC (Arquitetura, Engenharia e Construção) em Português de Portugal (pt-PT).
      Dados actuais do projecto: ${JSON.stringify(projectContext)}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: userQuery,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        },
      });

      const aiText = response.text || "Erro ao processar resposta técnica.";
      
      const aiMessage: Message = {
        id: Date.now() + 1,
        user: "BHA AI CORE",
        time: new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }),
        message: aiText,
        isAi: true
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        user: "SISTEMA",
        time: "Agora",
        message: "Erro na conexão com o BHA AI CORE. Verifique o servidor BIM.",
        isError: true
      } as Message]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSend = async () => {
    if (!msgInput.trim()) return;
    
    const userMsgText = msgInput;
    const newMessage: Message = {
      id: Date.now(),
      user: "Baruc H. Alfândega (Admin)",
      time: new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }),
      message: userMsgText,
      self: true
    };
    
    setMessages(prev => [...prev, newMessage]);
    setMsgInput('');

    if (userMsgText.toLowerCase().includes('@ai') || userMsgText.includes('?')) {
      await askBhaAi(userMsgText.replace('@ai', '').trim());
    }
  };

  return (
    <div className="w-full h-full flex bg-slate-950 text-white overflow-hidden font-sans">
      <div className="w-80 border-r border-white/10 p-8 flex flex-col shrink-0 bg-slate-900/50 backdrop-blur-md">
        <h2 className="text-2xl font-black uppercase tracking-tighter italic mb-10 flex items-center gap-4 text-blue-400">
          <Users size={28} /> BHA-SYNC
        </h2>
        
        <div className="space-y-8 flex-1">
          <div className="space-y-5">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4 block">Especialistas Online</span>
            <UserRow name="Baruc H. Alfândega" role="Admin BIM Principal" active self />
            <UserRow name="BHA AI CORE" role="Inteligência Analítica" active isAi />
            <UserRow name="Eng. André Silva" role="Engenharia Estrutural" active />
            <UserRow name="Arq. Maria Santos" role="Arquitectura & Design" active />
          </div>

          <div className="mt-auto p-6 bg-blue-600/10 rounded-3xl border border-blue-500/20 flex gap-4">
            <ShieldCheck className="text-blue-500 shrink-0" size={24} />
            <p className="text-[10px] font-bold text-blue-300 leading-relaxed uppercase">
              Sincronização via BHA-NET Ativa. {state.elements.length} elementos monitorizados.
            </p>
          </div>
        </div>

        <button className="w-full bg-blue-700 py-4 mt-8 rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-blue-800 transition-all shadow-2xl shadow-blue-900/20 border border-white/10 active:scale-95">
          <Share2 size={16} /> Convidar Consultor
        </button>
      </div>

      <div className="flex-1 flex flex-col bg-slate-950 relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="h-20 border-b border-white/10 flex items-center px-10 justify-between z-10 backdrop-blur-sm bg-slate-950/80">
          <div className="flex items-center gap-5">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_15px_#22c55e]" />
            <span className="text-lg font-black uppercase tracking-tighter italic text-white">Consola BHA INFRAESTRUTURAS</span>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-black text-blue-500 uppercase tracking-widest bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/20">
            <Sparkles size={16} /> BHA-AI Engine Empa Yaka v3.5
          </div>
        </div>

        <div id="chat-messages" className="flex-1 p-10 space-y-8 overflow-y-auto custom-scrollbar z-10">
          {messages.map((msg: Message) => (
            <div key={msg.id} className={`flex flex-col ${msg.self ? 'items-end' : 'items-start'} animate-in slide-in-from-bottom-2 duration-500`}>
              <div className="flex gap-3 items-center mb-2 px-2">
                <span className={`text-[10px] font-black uppercase tracking-widest ${msg.isAi ? 'text-blue-400' : (msg.self ? 'text-blue-400' : 'text-slate-400')}`}>
                  {msg.isAi && <Sparkles size={10} className="inline mr-1" />}
                  {msg.user}
                </span>
                <span className="text-[9px] font-bold text-slate-700">{msg.time}</span>
              </div>
              <div className={`max-w-xl p-5 rounded-3xl text-[12px] font-bold leading-relaxed shadow-xl border ${
                msg.isAi 
                  ? 'bg-slate-900 text-blue-100 border-blue-500/30 rounded-tl-none shadow-[0_0_30px_rgba(37,99,235,0.1)]' 
                  : (msg.self ? 'bg-blue-700 text-white rounded-tr-none border-blue-600' : 'bg-white/5 text-slate-300 rounded-tl-none border-white/10')
              }`}>
                {msg.message}
                {msg.errorId && (
                  <button 
                    onClick={() => onHighlight(msg.errorId!)}
                    className="mt-5 w-full bg-red-600 text-white py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-red-700 transition-all active:scale-95 shadow-lg shadow-red-900/20"
                  >
                    <AlertCircle size={18} /> Destacar Erro: {msg.errorId}
                  </button>
                )}
                {msg.reservation && (
                  <div className="mt-4 flex items-center gap-3 bg-amber-500/10 border border-amber-500/30 text-amber-500 p-3 rounded-xl text-[10px] font-black uppercase">
                    <Lock size={14} /> Elemento Reservado: {msg.reservation}
                  </div>
                )}
              </div>
            </div>
          ))}
          {isAiLoading && (
            <div className="flex flex-col items-start animate-pulse">
               <div className="flex gap-3 items-center mb-2 px-2">
                 <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">
                    <Sparkles size={10} className="inline mr-1" /> BHA AI CORE
                 </span>
               </div>
               <div className="bg-slate-900 border border-blue-500/20 p-5 rounded-3xl rounded-tl-none flex items-center gap-3">
                  <Loader2 className="animate-spin text-blue-500" size={16} />
                  <span className="text-[11px] font-black text-blue-400 uppercase tracking-widest">A analisar geometria do projecto...</span>
               </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className="p-10 border-t border-white/10 bg-slate-900/30 z-10 backdrop-blur-md">
          <div className="bg-white/5 border border-white/10 p-2.5 rounded-[2.5rem] flex items-center gap-4 shadow-inner focus-within:border-blue-500/50 transition-colors">
            <div className="p-4 text-slate-600">
               <MessageSquare size={20} />
            </div>
            <input 
              id="chat-input"
              type="text" 
              value={msgInput}
              onChange={(e) => setMsgInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Digite @ai para consulta técnica ou envie uma questão..." 
              className="bg-transparent flex-1 px-4 py-4 text-[13px] font-bold text-white focus:outline-none placeholder:text-slate-700" 
            />
            <button 
              onClick={handleSend}
              disabled={isAiLoading}
              className={`p-5 bg-blue-700 rounded-full hover:bg-blue-600 transition-all text-white active:scale-90 shadow-2xl shadow-blue-700/30 border border-white/20 ${isAiLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Send size={20} />
            </button>
          </div>
          <div className="mt-4 text-center">
             <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">O Motor AI pode analisar elementos e sugerir correções estruturais.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const UserRow = ({ name, role, active, self, isAi }: { name: string, role: string, active?: boolean, self?: boolean, isAi?: boolean }) => (
  <div className={`flex items-center justify-between p-4 rounded-[2rem] transition-all cursor-pointer border ${self || isAi ? 'bg-blue-700/10 border-blue-500/30' : 'hover:bg-white/5 border-transparent'}`}>
    <div className="flex items-center gap-4">
      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-[12px] font-black shadow-lg ${isAi ? 'bg-slate-900 text-blue-400 border border-blue-500/30' : (active ? 'bg-blue-700 text-white' : 'bg-slate-800 text-slate-500')}`}>
        {isAi ? <Sparkles size={20} /> : name.substring(0, 2).toUpperCase()}
      </div>
      <div>
        <div className="text-[12px] font-black uppercase tracking-tight text-white">{name} {self && "(ADMIN)"}</div>
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{role}</div>
      </div>
    </div>
    {active && <div className={`w-2 h-2 rounded-full shadow-[0_0_10px_#22c55e] ${isAi ? 'bg-blue-500 shadow-blue-500' : 'bg-green-500 shadow-green-500'}`} />}
  </div>
);

export default ViewSync;
