
import React from 'react';
import { Package, Smartphone, Droplets, Settings2, Zap, Home, X } from 'lucide-react';

interface Props {
  onSelect: (item: string) => void;
  onClose: () => void;
}

const LibraryPanel: React.FC<Props> = ({ onSelect, onClose }) => {
  const categories = [
    { name: 'Arquitetura', icon: Home, items: ['Paredes', 'Lajes', 'Pilares', 'Vigas', 'Coberturas', 'Escadas'] },
    { name: 'Mobiliário', icon: Package, items: ['Camas', 'Sofás', 'Mesas', 'Cadeiras', 'Armários'] },
    { name: 'Electrónicos', icon: Smartphone, items: ['TVs', 'Computadores', 'Sistemas de Som', 'Eletrodomésticos'] },
    { name: 'Hidráulica', icon: Droplets, items: ['Sanitários', 'Lavatórios', 'Tubagens', 'Torneiras', 'Sifões'] },
    { name: 'Mecânica', icon: Settings2, items: ['Ar Condicionado', 'Ventilação', 'Motores'] },
    { name: 'Eléctrica', icon: Zap, items: ['Quadros', 'Tomadas', 'Pontos de Luz', 'Interruptores'] },
  ];

  return (
    <div className="absolute top-24 left-16 w-80 bg-[#f0f0f0] border border-gray-400 shadow-2xl z-[70] flex flex-col rounded-sm animate-in fade-in slide-in-from-left-4">
      <div className="bg-[#e0e0e0] p-2 flex justify-between items-center border-b border-gray-400">
        <span className="text-[11px] font-black uppercase tracking-tight text-gray-700">Definições de Objecto</span>
        <X size={14} className="text-gray-500 cursor-pointer hover:text-red-500" onClick={onClose} />
      </div>
      <div className="flex-1 overflow-y-auto max-h-[60vh] p-3 space-y-4 custom-scrollbar bg-white">
        {categories.map((cat) => (
          <div key={cat.name} className="space-y-1">
            <div className="flex items-center gap-2 text-[10px] font-black text-blue-800 uppercase border-b border-gray-100 pb-1">
              <cat.icon size={12} /> {cat.name}
            </div>
            <div className="grid grid-cols-2 gap-1 pt-1">
              {cat.items.map((item) => (
                <button
                  key={item}
                  onClick={() => onSelect(item)}
                  className="text-left px-2 py-1 text-[10px] text-gray-600 hover:bg-blue-100 hover:text-blue-700 rounded transition-colors"
                >
                  • {item}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 bg-[#f8f8f8] border-t border-gray-300 text-[9px] text-gray-400 italic">
        BHA-MIC Library v2.5 | Autor: Baruc Alfândega
      </div>
    </div>
  );
};

export default LibraryPanel;
