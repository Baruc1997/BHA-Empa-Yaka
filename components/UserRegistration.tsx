
import React, { useState, useRef, useEffect } from 'react';
import { X, Shield, UserPlus, Fingerprint, Mail, Camera, Loader2, Upload, RefreshCw, Check } from 'lucide-react';

interface Props {
  onClose: () => void;
  onRegister: (data: any) => void;
}

const UserRegistration: React.FC<Props> = ({ onClose, onRegister }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    avatar: '',
    role: 'Engenheiro Civil',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startCamera = async () => {
    try {
      setIsCapturing(true);
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setError('Câmera não acessível. Verifique as permissões.');
      setIsCapturing(false);
    }
  };

  const takePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = 400;
      canvas.height = 400;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Cortar quadrado central
        const size = Math.min(videoRef.current.videoWidth, videoRef.current.videoHeight);
        const startX = (videoRef.current.videoWidth - size) / 2;
        const startY = (videoRef.current.videoHeight - size) / 2;
        ctx.drawImage(videoRef.current, startX, startY, size, size, 0, 0, 400, 400);
        const dataUrl = canvas.toDataURL('image/png');
        setFormData({ ...formData, avatar: dataUrl });
        stopCamera();
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCapturing(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem.');
      return;
    }
    setLoading(true);
    
    const userData = {
      ...formData,
      email: formData.email.trim().toLowerCase(),
      fullName: `${formData.firstName} ${formData.lastName}`
    };

    setTimeout(() => {
      localStorage.setItem(`BHA_USER_${userData.email}`, JSON.stringify(userData));
      onRegister(userData);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-slate-950/95 backdrop-blur-xl p-4 animate-in fade-in duration-300">
      <div className="max-w-md w-full bg-white shadow-[0_50px_100px_rgba(0,0,0,0.8)] rounded-[3rem] overflow-hidden relative border border-white/20 font-sans">
        <div className="bg-[#003366] p-8 text-white text-center relative overflow-hidden">
          <button onClick={() => { stopCamera(); onClose(); }} className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors z-20">
            <X size={24} />
          </button>
          
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative mb-4 group">
               <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-blue-500/30 overflow-hidden flex items-center justify-center shadow-2xl relative">
                  {isCapturing ? (
                    <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover scale-x-[-1]" />
                  ) : formData.avatar ? (
                    <img src={formData.avatar} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <UserPlus size={40} className="text-blue-400" />
                  )}
                  {loading && <div className="absolute inset-0 bg-black/40 flex items-center justify-center"><Loader2 className="animate-spin text-white" /></div>}
               </div>
               
               <div className="flex gap-2 mt-4 justify-center">
                  {!isCapturing ? (
                    <>
                      <button type="button" onClick={startCamera} className="p-2 bg-blue-600 rounded-full hover:bg-blue-500 transition-all text-white shadow-lg" title="Tirar Foto">
                        <Camera size={16} />
                      </button>
                      <button type="button" onClick={() => fileInputRef.current?.click()} className="p-2 bg-slate-700 rounded-full hover:bg-slate-600 transition-all text-white shadow-lg" title="Carregar do Dispositivo">
                        <Upload size={16} />
                      </button>
                      <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
                    </>
                  ) : (
                    <>
                      <button type="button" onClick={takePhoto} className="px-4 py-1.5 bg-green-600 rounded-full font-black text-[10px] uppercase tracking-widest text-white shadow-lg flex items-center gap-2">
                        <Check size={14} /> Capturar
                      </button>
                      <button type="button" onClick={stopCamera} className="p-2 bg-red-600 rounded-full text-white shadow-lg">
                        <X size={16} />
                      </button>
                    </>
                  )}
               </div>
            </div>
            <h2 className="text-2xl font-black uppercase italic tracking-tighter">Identidade AEC</h2>
            <p className="text-[9px] font-bold text-blue-300 uppercase tracking-widest mt-1 italic">Baruc Alfândega Platinum ID</p>
          </div>
        </div>

        <form className="p-8 space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar" onSubmit={handleSubmit}>
          {error && <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-[10px] font-black border border-red-100 flex items-center gap-3"><Shield size={16} /> {error}</div>}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Nome</label>
              <input type="text" required value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Apelido</label>
              <input type="text" required value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">E-mail Profissional</label>
            <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm" placeholder="exemplo@bha.com" />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Especialidade BIM</label>
            <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-bold focus:outline-none text-sm appearance-none">
              <option>ArchiCAD Expert</option>
              <option>Engenheiro de Estruturas</option>
              <option>Coordenador BIM</option>
              <option>Projectista de Pontes</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Senha</label>
              <input type="password" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-mono focus:ring-2 focus:ring-blue-600 text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Confirmar</label>
              <input type="password" required value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-3.5 rounded-2xl font-mono focus:ring-2 focus:ring-blue-600 text-sm" />
            </div>
          </div>

          <button type="submit" disabled={loading} className={`w-full bg-[#003366] text-white font-black py-5 rounded-3xl hover:bg-blue-800 transition-all uppercase tracking-[0.2em] text-[11px] mt-6 flex items-center justify-center gap-3 shadow-xl active:scale-95 ${loading ? 'opacity-50 cursor-wait' : ''}`}>
            {loading ? <Loader2 size={20} className="animate-spin" /> : <Fingerprint size={20} />}
            Ativar Perfil Platinum
          </button>
          
          <div className="text-center pb-4 opacity-40">
            <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">© Baruc Henriques Alfândega • 2026</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserRegistration;
