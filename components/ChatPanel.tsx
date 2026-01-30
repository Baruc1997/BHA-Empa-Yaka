
import React, { useState } from 'react';
import { Send, User, MessageSquare } from 'lucide-react';

const ChatPanel: React.FC = () => {
  const [msg, setMsg] = useState('');
  const [history, setHistory] = useState([
    { user: 'Baruc Alfândega', text: 'Motor Platinum v3.5 iniciado.', time: '09:00', self: true },
    { user: 'Eng. Estrutural', text: 'Validar sapata do eixo B-12.', time: '09:15', self: false }
  ]);

  const handleSend = () => {
    if (!msg) return;
    setHistory([...history, { 
      user: 'Baruc Alfândega', 
      text: msg, 
      time: new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }), 
      self: true 
    }]);
    setMsg('');
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 border-t border-gray-200">
      <div className="p-3 border-b border-gray-200 bg-white flex items-center gap-2">
        <MessageSquare size={14} className="text-blue-600" />
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">Chat Técnico BHA-Sync</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
        {history.map((h, i) => (
          <div key={i} className={`flex flex-col ${h.self ? 'items-end' : 'items-start'}`}>
            <div className="flex gap-2 items-center mb-0.5">
              <span className={`text-[8px] font-black uppercase ${h.self ? 'text-blue-600' : 'text-slate-400'}`}>{h.user}</span>
              <span className="text-[7px] text-slate-300 font-bold">{h.time}</span>
            </div>
            <div className={`px-3 py-2 rounded-xl text-[10px] font-bold max-w-[90%] shadow-sm ${
              h.self ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white text-slate-600 border border-gray-200 rounded-tl-none'
            }`}>
              {h.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-2 bg-white border-t border-gray-200 flex gap-2">
        <input 
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Mensagem técnica..."
          className="flex-1 bg-slate-100 border-none rounded-lg px-3 py-2 text-[10px] font-bold focus:ring-1 focus:ring-blue-500 outline-none"
        />
        <button onClick={handleSend} className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Send size={14} />
        </button>
      </div>
    </div>
  );
};

export default ChatPanel;
