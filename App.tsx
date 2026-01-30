
import React, { useState, useEffect, useCallback } from 'react';
import { 
  MousePointer2, Square, AlignJustify, Box, Minus, Triangle, Ruler, Type, Trash2, 
  ChevronDown, Layout, Settings, Camera, User, LogOut, Settings2, Sun, Coins, 
  Activity, Share2, CheckCircle2, Menu as MenuIcon, Map, Layers, BarChart3, PanelRightClose, PanelRight,
  PlusSquare, FolderPlus, FilePlus
} from 'lucide-react';
import { AppTab, BIMState, ElementType, DisplayMode, BuildingElement, BHA_MATERIAL_SPECS } from './types';
import View2D from './components/View2D';
import View3D from './components/View3D';
import ViewStats from './components/ViewStats';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';
import IntroCinematic from './components/IntroCinematic';
import PropertiesPanel from './components/PropertiesPanel';
import ViewAR from './components/ViewAR';
import HelpManual from './components/HelpManual';
import UserRegistration from './components/UserRegistration';
import ProjectRegistration from './components/ProjectRegistration';
import GridToolDialog from './components/GridToolDialog';
import Logo from './components/Logo';

const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('Consultor AEC Platinum'); 
  const [userAvatar, setUserAvatar] = useState<string | null>(null);
  const [userRole, setUserRole] = useState('Especialista BIM');
  const [activeTab, setActiveTab] = useState<AppTab | 'AR'>(AppTab.VIEW_2D);
  const [selectedTool, setSelectedTool] = useState<ElementType>(ElementType.SETA);
  const [showUserRegister, setShowUserRegister] = useState(false);
  const [showProjectRegister, setShowProjectRegister] = useState(false);
  const [showNavigator, setShowNavigator] = useState(window.innerWidth > 1024);
  const [showManual, setShowManual] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [showGridDialog, setShowGridDialog] = useState(false);
  const [shareToast, setShareToast] = useState(false);

  const [bimState, setBimState] = useState<BIMState>({
    elements: [
      { id: 'PAR-EXT-01', type: ElementType.WALL, points: [{ x: 100, y: 100 }, { x: 900, y: 100 }], height: 3.2, thickness: 0.25, layer: 'Parede.EXT', material: "Betão Armado C25/30", elevation: 0 },
      { id: 'PON-DECK-01', type: ElementType.BRIDGE_DECK, points: [{ x: 100, y: 500 }, { x: 900, y: 500 }], height: 1.2, thickness: 12.0, layer: 'Estruturas.OBRA', material: "Betão Armado C25/30", elevation: 15 },
    ],
    roofSlope: 22.5,
    selectedIds: [],
    renderMode: 'realistic',
    displayMode: DisplayMode.DESIGN,
    currency: 'MZN',
    materialSettings: BHA_MATERIAL_SPECS,
    isKillSwitchActive: false,
    activeFloor: '0. Pavimento Térreo',
    activeView: 'Vivenda de Luxo Platinum T4',
    scale: "1:50",
    zoom: 120,
    angle: 0.00,
    penSet: "BHA_PLATINUM_SET",
    modelViewOptions: "CONSTRUÇÃO",
    graphicOverrides: "SEM_SOBREPOSICAO",
    mvoOpenDoors: false,
    toolSettings: {
      height: 3.20,
      thickness: 0.25,
      elevation: 0.00,
      layer: 'Parede.EXT',
      material: "Betão Armado C25/30",
      referenceLine: 'Face Externa',
      constructionMethod: 'Simples',
      structureType: 'Simples',
      idPrefix: 'PAR',
      linkedFloorTop: '1. Piso Superior',
      linkedFloorBase: '0. Pavimento Térreo',
    },
    currentCommand: 'BHA-Empa Yaka Platinum AEC Engine Online.'
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024 && showNavigator) setShowNavigator(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [showNavigator]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setShareToast(true);
      setTimeout(() => setShareToast(false), 3000);
    });
  };

  const deleteSelectedElements = useCallback(() => {
    setBimState(prev => {
      const newElements = prev.elements.filter(el => !prev.selectedIds.includes(el.id));
      return { ...prev, elements: newElements, selectedIds: [], currentCommand: 'LIMPEZA: Elementos removidos.' };
    });
  }, []);

  const handleLoginSuccess = (name: string, avatar?: string, role?: string) => {
    setUserName(name);
    if (avatar) setUserAvatar(avatar);
    if (role) setUserRole(role);
    setIsAuthenticated(true);
    setShowUserRegister(false);
  };

  const handleNewProject = (data: any) => {
    setBimState(prev => ({
      ...prev,
      activeView: data.clientName.toUpperCase() + ' - ' + data.type,
      currentCommand: `PROJECTO: Novo cadastro registado para ${data.clientName}.`
    }));
    setShowProjectRegister(false);
  };

  if (showIntro) return <IntroCinematic onComplete={() => setShowIntro(false)} />;

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#e0e0e0] text-[#333] font-sans selection:bg-cyan-100">
      {shareToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[3000] animate-bounce">
           <div className="bg-[#0d1117] border border-cyan-500/50 px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl backdrop-blur-md">
              <CheckCircle2 size={18} className="text-cyan-400" />
              <span className="text-white font-black uppercase text-[10px] tracking-widest">Link Platinum Copiado</span>
           </div>
        </div>
      )}

      {!isAuthenticated ? (
        <Login onLogin={handleLoginSuccess} onShowRegister={() => setShowUserRegister(true)} />
      ) : (
        <>
          <nav className="h-16 md:h-20 bg-[#0d1117] border-b border-cyan-500/20 flex items-center px-4 md:px-6 shrink-0 z-[1000] text-white/70 safe-top">
            {/* Ajuste responsivo de pt para descer o logo conforme o dispositivo */}
            <div className="mr-4 md:mr-8 flex items-center gap-2 md:gap-3 h-full cursor-pointer pt-4 sm:pt-5 md:pt-7" onClick={() => setActiveTab(AppTab.VIEW_2D)}>
               <Logo size={36} showText={false} />
               <div className="flex flex-col hidden sm:flex">
                  <span className="text-white font-black text-sm md:text-lg leading-none tracking-tight">BHA-Empa Yaka</span>
                  <span className="text-[7px] text-cyan-400 font-bold uppercase tracking-widest">Platinum Engine</span>
               </div>
            </div>
            
            <div className="flex gap-4 md:gap-6 font-bold uppercase text-[9px] tracking-[0.1em] md:tracking-[0.2em] relative overflow-x-auto no-scrollbar h-full">
              <div className="relative h-full flex items-center">
                <span 
                  onClick={() => setActiveMenu(activeMenu === 'projecto' ? null : 'projecto')}
                  className={`hover:text-white cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${activeMenu === 'projecto' ? 'text-cyan-400 underline' : ''}`}
                >
                  Projecto <ChevronDown size={10} />
                </span>
                {activeMenu === 'projecto' && (
                  <div className="absolute top-12 left-0 w-48 md:w-56 bg-[#0d1117] border border-cyan-500/30 shadow-2xl rounded-2xl overflow-hidden py-2 z-[1100] animate-in fade-in zoom-in-95 duration-200">
                    <MenuSubItem icon={FilePlus} label="Novo Projecto" onClick={() => { setShowProjectRegister(true); setActiveMenu(null); }} />
                    <MenuSubItem icon={Map} label="Gerenciar Obras" onClick={() => { setActiveMenu(null); }} />
                  </div>
                )}
              </div>
              
              <div className="relative h-full flex items-center">
                <span 
                  onClick={() => setActiveMenu(activeMenu === 'janelas' ? null : 'janelas')}
                  className={`hover:text-white cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${activeMenu === 'janelas' ? 'text-cyan-400 underline' : ''}`}
                >
                  Menu <ChevronDown size={10} />
                </span>
                {activeMenu === 'janelas' && (
                  <div className="absolute top-12 left-0 w-48 md:w-56 bg-[#0d1117] border border-cyan-500/30 shadow-2xl rounded-2xl overflow-hidden py-2 z-[1100] animate-in fade-in zoom-in-95 duration-200">
                    <MenuSubItem icon={Layout} label="Planta 2D" active={activeTab === AppTab.VIEW_2D} onClick={() => { setActiveTab(AppTab.VIEW_2D); setActiveMenu(null); }} />
                    <MenuSubItem icon={Box} label="Perspectiva 3D" active={activeTab === AppTab.VIEW_3D} onClick={() => { setActiveTab(AppTab.VIEW_3D); setActiveMenu(null); }} />
                    <MenuSubItem icon={Camera} label="Realidade Aumentada" active={activeTab === 'AR'} onClick={() => { setActiveTab('AR'); setActiveMenu(null); }} />
                    <MenuSubItem icon={BarChart3} label="Estatísticas" active={activeTab === AppTab.STATS} onClick={() => { setActiveTab(AppTab.STATS); setActiveMenu(null); }} />
                    <div className="border-t border-white/5 my-1" />
                    <MenuSubItem icon={Settings} label="Administração" active={activeTab === AppTab.ADMIN} onClick={() => { setActiveTab(AppTab.ADMIN); setActiveMenu(null); }} />
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1" />

            <div className="flex items-center gap-3 md:gap-6 h-full">
              <div className="flex items-center gap-2 md:gap-3 h-full pr-2 md:pr-6 sm:border-r border-white/10 group cursor-pointer" onClick={() => setShowUserRegister(true)}>
                <div className="flex flex-col items-end hidden sm:flex">
                   <span className="text-white font-black uppercase text-[10px] group-hover:text-cyan-400 transition-colors">{userName}</span>
                   <span className="text-slate-500 font-bold text-[7px] uppercase tracking-widest">{userRole}</span>
                </div>
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-slate-800 border border-cyan-400/50 overflow-hidden flex items-center justify-center shadow-lg">
                  {userAvatar ? <img src={userAvatar} alt="Perfil" className="w-full h-full object-cover" /> : <User size={16} className="text-slate-500" />}
                </div>
              </div>
              <LogOut size={16} className="hover:text-red-500 cursor-pointer text-slate-500" onClick={() => setIsAuthenticated(false)} />
            </div>
          </nav>

          <div className="h-10 bg-white border-b border-gray-300 flex items-center px-4 md:px-6 gap-4 md:gap-8 shrink-0 z-[900] shadow-sm overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-2 pr-4 border-r border-gray-100 hide-mobile">
               <div className="p-1 bg-cyan-50 text-cyan-600 rounded">
                 <Settings2 size={12} />
               </div>
               <span className="font-black uppercase text-[8px] text-gray-400 tracking-widest">BIM Core</span>
            </div>
            <InfoParam label="Projecto" value={bimState.activeView} />
            <InfoParam label="Altura" value={`${bimState.toolSettings.height.toFixed(2)}m`} />
            <InfoParam label="Escala" value={bimState.scale} />
            <div className="flex-1" />
            <div className="flex items-center gap-3">
               <Sun size={14} className="text-amber-500" />
               <div className="w-[1px] h-4 bg-gray-200" />
               <Coins size={14} className="text-slate-300" />
            </div>
          </div>

          <div className="flex-1 flex overflow-hidden">
            <aside className="w-12 md:w-16 bg-[#f8f8f8] border-r border-gray-300 flex flex-col items-center py-4 md:py-6 gap-2 md:gap-3 shrink-0 z-[800] overflow-y-auto no-scrollbar shadow-inner safe-left">
              <ToolBtn active={selectedTool === ElementType.SETA} icon={MousePointer2} onClick={() => setSelectedTool(ElementType.SETA)} title="Seleção (Esc)" />
              <ToolBtn active={selectedTool === ElementType.MARQUEE} icon={Square} onClick={() => setSelectedTool(ElementType.MARQUEE)} />
              <div className="w-8 h-[1px] bg-gray-200 my-1 md:my-2" />
              <ToolBtn active={selectedTool === ElementType.WALL} icon={AlignJustify} onClick={() => setSelectedTool(ElementType.WALL)} />
              <ToolBtn active={selectedTool === ElementType.SLAB} icon={Box} onClick={() => setSelectedTool(ElementType.SLAB)} />
              <ToolBtn active={selectedTool === ElementType.COLUMN} icon={Minus} onClick={() => setSelectedTool(ElementType.COLUMN)} />
              <ToolBtn active={selectedTool === ElementType.ROOF} icon={Triangle} onClick={() => setSelectedTool(ElementType.ROOF)} />
              <div className="w-8 h-[1px] bg-gray-200 my-1 md:my-2" />
              <ToolBtn active={selectedTool === ElementType.DIMENSION} icon={Ruler} onClick={() => setSelectedTool(ElementType.DIMENSION)} className="text-cyan-600" />
              <ToolBtn active={selectedTool === ElementType.TEXT} icon={Type} onClick={() => setSelectedTool(ElementType.TEXT)} className="text-cyan-600" />
              <div className="flex-1" />
              <ToolBtn active={false} icon={Trash2} onClick={deleteSelectedElements} className="text-red-500 hover:bg-red-50" />
            </aside>

            <main className="flex-1 flex flex-col min-w-0 relative bg-[#e0e0e0] p-1 md:p-1.5 overflow-hidden">
              <div className="flex-1 bg-white border border-gray-400 relative overflow-hidden shadow-2xl rounded-xl md:rounded-2xl">
                {activeTab === AppTab.VIEW_2D && (
                  <View2D state={bimState} setState={setBimState} selectedTool={selectedTool} onMouseMove={() => {}} />
                )}
                {activeTab === AppTab.VIEW_3D && <View3D state={bimState} />}
                {activeTab === AppTab.STATS && <ViewStats state={bimState} />}
                {activeTab === AppTab.ADMIN && <AdminPanel state={bimState} setState={setBimState} onClose={() => setActiveTab(AppTab.VIEW_2D)} />}
                {activeTab === 'AR' && <ViewAR />}

                <div className="absolute bottom-4 left-4 md:bottom-10 md:left-10 flex flex-col gap-3 md:gap-4 z-[700]">
                   <NavFloatingBtn active={activeTab === AppTab.VIEW_2D} label="2D" onClick={() => setActiveTab(AppTab.VIEW_2D)} />
                   <NavFloatingBtn active={activeTab === AppTab.VIEW_3D} label="3D" onClick={() => setActiveTab(AppTab.VIEW_3D)} />
                   <button 
                     onClick={handleShare} 
                     className="w-12 h-12 md:w-14 md:h-14 rounded-2xl md:rounded-3xl bg-cyan-500 text-white shadow-xl flex items-center justify-center border-2 border-white/20 hover:scale-110 active:scale-90 transition-all"
                   >
                     <Share2 size={20} />
                   </button>
                   <button 
                     onClick={() => setShowNavigator(!showNavigator)} 
                     className="w-12 h-12 md:w-14 md:h-14 rounded-2xl md:rounded-3xl bg-white text-slate-600 shadow-xl flex items-center justify-center border border-gray-200 lg:hidden"
                   >
                     {showNavigator ? <PanelRightClose size={20} /> : <PanelRight size={20} />}
                   </button>
                </div>

                <div className="absolute top-4 left-4 md:top-6 md:left-6 z-[700] pointer-events-none">
                   <div className="bg-white/90 backdrop-blur px-3 py-1.5 md:px-4 md:py-2 border border-slate-300 rounded-xl flex items-center gap-2 md:gap-3 shadow-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-[8px] md:text-[10px] font-black uppercase text-slate-800 tracking-wider">Platinum v2 Activo</span>
                   </div>
                </div>
              </div>

              <div className="h-7 md:h-8 bg-[#0d1117] text-cyan-400 flex items-center px-4 md:px-6 gap-4 md:gap-8 shrink-0 font-mono text-[8px] md:text-[10px] uppercase tracking-tighter border-t border-cyan-500/10 mt-1 rounded-lg md:rounded-xl safe-bottom">
                <div className="flex items-center gap-2 md:gap-3 overflow-hidden">
                  <Activity size={10} className="text-cyan-500 shrink-0" />
                  <span className="font-bold opacity-80 truncate">{bimState.currentCommand}</span>
                </div>
                <div className="flex-1" />
                <div className="flex items-center gap-4 md:gap-6 font-bold whitespace-nowrap">
                  <span className="hide-mobile">ESC: {bimState.scale}</span>
                  <span className="hide-mobile">ZOOM: {bimState.zoom}%</span>
                  <span className="text-white/40">BHA-Empa Yaka</span>
                </div>
              </div>
            </main>

            {showNavigator && (
              <aside className="fixed inset-y-0 right-0 w-72 bg-[#f8f8f8] border-l border-gray-300 flex flex-col shrink-0 z-[1200] lg:relative lg:z-[800] animate-in slide-in-from-right duration-300 shadow-2xl lg:shadow-none safe-right">
                <div className="p-4 md:p-6 bg-white border-b border-gray-200 flex justify-between items-center">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center">
                       {userAvatar ? <img src={userAvatar} alt="U" className="w-full h-full object-cover" /> : <User size={20} className="text-slate-300" />}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-black text-[10px] md:text-[11px] text-slate-900 uppercase truncate max-w-[120px]">{userName}</span>
                      <span className="text-[7px] md:text-[8px] font-black text-slate-400 uppercase tracking-widest">{userRole}</span>
                    </div>
                  </div>
                  <button onClick={() => setShowNavigator(false)} className="p-2 lg:hidden text-slate-400 hover:text-slate-900">
                    <X size={18} />
                  </button>
                </div>
                
                <div className="p-3 bg-[#f1f5f9] border-b border-gray-200 flex justify-between items-center px-6">
                   <span className="font-black uppercase tracking-widest text-[9px] text-slate-500">Navegador AEC</span>
                   <Map size={12} className="text-slate-400" />
                </div>

                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6 no-scrollbar">
                  <NavSection title="Documentação" items={['Projecto Executivo', 'Mapas de Quantidades']} active />
                  <NavSection title="Níveis" items={['Cobertura', 'Piso 1', 'Piso Térreo']} icon={Layers} />
                </div>

                <div className="p-4 md:p-5 border-t border-gray-300 bg-white shadow-2xl">
                    <PropertiesPanel state={bimState} setState={setBimState} onRender={() => setActiveTab(AppTab.VIEW_3D)} />
                </div>
              </aside>
            )}
          </div>
        </>
      )}

      {showManual && <HelpManual onClose={() => setShowManual(false)} />}
      {showUserRegister && <UserRegistration onClose={() => setShowUserRegister(false)} onRegister={(data) => handleLoginSuccess(data.fullName, data.avatar, data.role)} />}
      {showProjectRegister && <ProjectRegistration onClose={() => setShowProjectRegister(false)} onSubmit={handleNewProject} />}
      {showGridDialog && <GridToolDialog onClose={() => setShowGridDialog(false)} onGenerate={() => {}} />}
    </div>
  );
};

const ToolBtn = ({ active, icon: Icon, onClick, title, className = "" }: any) => (
  <button 
    onClick={onClick} 
    title={title} 
    className={`w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-xl transition-all border ${active ? 'bg-slate-900 border-slate-950 text-white shadow-xl scale-110' : `bg-white border-transparent text-slate-400 hover:bg-slate-50 hover:text-slate-600 ${className}`}`}
  >
    <Icon size={18} />
  </button>
);

const NavFloatingBtn = ({ active, label, onClick }: any) => (
  <button 
    onClick={onClick} 
    className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl md:rounded-3xl flex items-center justify-center shadow-2xl font-black text-xs md:text-sm transition-all transform active:scale-90 ${active ? 'bg-slate-950 text-white border-2 border-white/20' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
  >
    {label}
  </button>
);

const InfoParam = ({ label, value }: any) => (
  <div className="flex flex-col min-w-max">
    <span className="text-[6px] md:text-[7px] font-black uppercase text-gray-400 leading-none mb-0.5 tracking-widest">{label}</span>
    <span className="text-[9px] md:text-[10px] font-black text-slate-600">{value}</span>
  </div>
);

const NavSection = ({ title, items, icon: Icon = Layers, active = false }: any) => (
  <div className="space-y-2">
    <div className="flex items-center gap-2 text-slate-400 font-black uppercase text-[9px] tracking-[0.1em] mb-1">
      <Icon size={12} /> {title}
    </div>
    <div className="pl-4 space-y-1 border-l-2 border-gray-200">
      {items.map((item: string) => (
        <div 
          key={item} 
          className={`px-2 py-1.5 rounded-lg cursor-pointer text-[9px] md:text-[10px] font-bold transition-colors ${active && (item.includes('Térreo') || item.includes('Executivo')) ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-gray-100'}`}
        >
          {item}
        </div>
      ))}
    </div>
  </div>
);

const MenuSubItem = ({ icon: Icon, label, onClick, active }: any) => (
  <div 
    onClick={onClick} 
    className={`px-4 py-3 flex items-center gap-4 cursor-pointer hover:bg-white/5 transition-colors group ${active ? 'bg-white/10 border-l-4 border-cyan-400' : ''}`}
  >
    <Icon size={16} className={active ? 'text-cyan-400' : 'text-slate-400'} />
    <span className={`text-[10px] md:text-[11px] font-bold uppercase tracking-tight ${active ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>{label}</span>
  </div>
);

const X = ({ size, className }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default App;
