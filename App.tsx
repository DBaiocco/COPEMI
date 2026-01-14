
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { members as initialData } from './data';
import { Member, FilterState, Role } from './types';
import MemberCard from './components/MemberCard';
import MemberEditModal from './components/MemberEditModal';
// Fix: Added missing 'Mail' and 'Phone' imports
import { Search, Users, ShieldCheck, PieChart, Briefcase, Info, X, Camera, Download, Settings, Plus, Upload, Mail, Phone } from 'lucide-react';

const App: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [filters, setFilters] = useState<FilterState>({ search: '', role: 'Todos' });
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Inicialização e Persistência
  useEffect(() => {
    const saved = localStorage.getItem('copemi_full_data');
    if (saved) {
      setMembers(JSON.parse(saved));
    } else {
      setMembers(initialData);
    }
  }, []);

  useEffect(() => {
    if (members.length > 0) {
      localStorage.setItem('copemi_full_data', JSON.stringify(members));
    }
  }, [members]);

  // Handlers CRUD
  const handleSaveMember = (member: Member) => {
    setMembers(prev => {
      const exists = prev.find(m => m.id === member.id);
      if (exists) {
        return prev.map(m => m.id === member.id ? member : m);
      }
      return [...prev, member];
    });
    setIsEditModalOpen(false);
    setEditingMember(null);
  };

  const handleDeleteMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
    setIsEditModalOpen(false);
    setEditingMember(null);
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(members, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', `copemi_backup_${new Date().toISOString().split('T')[0]}.json`);
    linkElement.click();
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const json = JSON.parse(e.target?.result as string);
          if (Array.isArray(json)) {
            setMembers(json);
            alert('Dados importados com sucesso!');
          }
        } catch (err) {
          alert('Erro ao ler arquivo de backup.');
        }
      };
      reader.readAsText(file);
    }
  };

  const filteredMembers = useMemo(() => {
    return members.filter(member => {
      const matchesSearch = 
        member.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        member.organization.toLowerCase().includes(filters.search.toLowerCase()) ||
        member.position.toLowerCase().includes(filters.search.toLowerCase());
      const matchesRole = filters.role === 'Todos' || member.role === filters.role;
      return matchesSearch && matchesRole;
    });
  }, [filters, members]);

  const stats = {
    total: members.length,
    conselheiros: members.filter(m => m.role === 'Conselheiro').length,
    executivos: members.filter(m => m.role === 'Executivo' || m.role === 'Analista').length,
    empresas: new Set(members.map(m => m.organization)).size
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans selection:bg-blue-100">
      {/* Admin Bar */}
      <div className={`bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] py-2 px-4 transition-all overflow-hidden flex justify-between items-center ${isAdmin ? 'h-10 opacity-100' : 'h-0 opacity-0'}`}>
        <span>Modo Administrador Ativo</span>
        <div className="flex gap-4">
          <button onClick={handleExportData} className="hover:text-blue-400 flex items-center gap-1"><Download size={10} /> Exportar Backup</button>
          <label className="hover:text-blue-400 flex items-center gap-1 cursor-pointer">
            <Upload size={10} /> Importar Backup
            <input type="file" className="hidden" accept=".json" onChange={handleImportData} />
          </label>
        </div>
      </div>

      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-800 text-white shadow-xl sticky top-0 z-40 border-b border-blue-700/50">
        <div className="max-w-7xl mx-auto px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-white p-2 rounded-lg shadow-inner">
                <div className="text-blue-900 font-black text-2xl tracking-tighter">COPEMI</div>
              </div>
              <div>
                <h1 className="text-lg font-bold leading-none">Conselho da Pequena e Média Indústria</h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="bg-blue-700/50 px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase">Gestão 2024-2027</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 sm:min-w-[300px]">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-blue-300" />
                </div>
                <input
                  type="text"
                  placeholder="Pesquisar..."
                  className="block w-full pl-10 pr-3 py-2.5 border border-blue-700/50 rounded-xl bg-blue-950/30 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                />
              </div>
              <button 
                onClick={() => setIsAdmin(!isAdmin)}
                className={`p-3 rounded-xl transition-all ${isAdmin ? 'bg-amber-500 text-white shadow-lg' : 'bg-blue-950/50 text-blue-300 hover:text-white'}`}
                title="Configurações / Modo Edição"
              >
                <Settings size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full">
        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Membros', val: stats.total, icon: Users, color: 'blue' },
            { label: 'Conselheiros', val: stats.conselheiros, icon: ShieldCheck, color: 'emerald' },
            { label: 'Staff FIERGS', val: stats.executivos, icon: Briefcase, color: 'amber' },
            { label: 'Empresas', val: stats.empresas, icon: PieChart, color: 'purple' },
          ].map((s, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div className={`p-3 bg-slate-50 text-slate-600 rounded-xl group-hover:bg-blue-50 transition-all`}>
                <s.icon size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</p>
                <p className="text-xl font-black text-slate-900">{s.val}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters & Actions */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            {['Todos', 'Coordenador', 'Vice-Coordenador', 'Executivo', 'Analista', 'Conselheiro'].map((role) => (
              <button
                key={role}
                onClick={() => setFilters(prev => ({ ...prev, role: role as any }))}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                  filters.role === role ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
          {isAdmin && (
            <button 
              onClick={() => { setEditingMember(null); setIsEditModalOpen(true); }}
              className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-blue-500/30 hover:bg-blue-700 active:scale-95 transition-all w-full md:w-auto justify-center"
            >
              <Plus size={16} /> Adicionar Membro
            </button>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMembers.map(m => (
            <MemberCard 
              key={m.id} 
              member={m} 
              onClick={() => setSelectedMember(m)}
              isAdmin={isAdmin}
              onEditClick={(e) => {
                e.stopPropagation();
                setEditingMember(m);
                setIsEditModalOpen(true);
              }}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-slate-200 bg-white">
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.3em]">Conselho da Pequena e Média Indústria</p>
        <p className="text-slate-300 text-[9px] mt-2 italic">Dashboard Administrativo Dinâmico</p>
      </footer>

      {/* Modals */}
      <MemberEditModal 
        isOpen={isEditModalOpen}
        member={editingMember}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveMember}
        onDelete={handleDeleteMember}
      />

      {/* View Detail Modal - Mantido conforme versão anterior mas com checks de imagem */}
      {selectedMember && !isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[2rem] shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative p-10 animate-in zoom-in-95 duration-300">
            <button onClick={() => setSelectedMember(null)} className="absolute top-8 right-8 p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-all"><X size={24} /></button>
            
            <div className="flex flex-col md:flex-row gap-10">
              <div className="w-48 h-48 rounded-[2.5rem] overflow-hidden shadow-2xl shrink-0 ring-4 ring-slate-50">
                {(selectedMember.photoUrl.startsWith('data:') || (selectedMember.photoUrl.startsWith('http') && !selectedMember.photoUrl.includes('picsum'))) ? (
                  <img src={selectedMember.photoUrl} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white text-5xl font-black">
                    {selectedMember.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </div>
                )}
              </div>
              <div className="space-y-4">
                <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-widest">{selectedMember.role}</span>
                <h2 className="text-4xl font-black text-slate-900 leading-tight">{selectedMember.name}</h2>
                <div className="space-y-1">
                  <p className="text-xl font-bold text-blue-600">{selectedMember.position}</p>
                  <p className="text-slate-500 font-medium">{selectedMember.organization}</p>
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 border-b pb-2">Biografia</h3>
                <p className="text-slate-700 leading-relaxed italic">"{selectedMember.bio}"</p>
              </div>
              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 border-b pb-2">Contato</h3>
                <div className="space-y-3">
                  {/* Fix: Use Mail and Phone icons (imported above) */}
                  {selectedMember.email && <p className="text-sm font-bold text-slate-800 flex gap-2"><Mail size={16} className="text-blue-500"/> {selectedMember.email}</p>}
                  {selectedMember.phone && <p className="text-sm font-bold text-slate-800 flex gap-2"><Phone size={16} className="text-blue-500"/> {selectedMember.phone}</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
