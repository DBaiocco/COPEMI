
import React, { useState, useEffect } from 'react';
import { Member, Role } from '../types';
import { X, Save, Trash2, Camera } from 'lucide-react';

interface MemberEditModalProps {
  member: Member | null; // Se null, estamos criando um novo
  isOpen: boolean;
  onClose: () => void;
  onSave: (member: Member) => void;
  onDelete?: (id: string) => void;
}

const MemberEditModal: React.FC<MemberEditModalProps> = ({ member, isOpen, onClose, onSave, onDelete }) => {
  const [formData, setFormData] = useState<Member>({
    id: '',
    name: '',
    role: 'Conselheiro',
    position: '',
    organization: '',
    email: '',
    phone: '',
    bio: '',
    photoUrl: 'https://picsum.photos/seed/new/200/200'
  });

  useEffect(() => {
    if (member) {
      setFormData(member);
    } else {
      setFormData({
        id: Date.now().toString(),
        name: '',
        role: 'Conselheiro',
        position: '',
        organization: '',
        email: '',
        phone: '',
        bio: '',
        photoUrl: 'https://picsum.photos/seed/new/200/200'
      });
    }
  }, [member, isOpen]);

  if (!isOpen) return null;

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const roles: Role[] = ['Coordenador', 'Vice-Coordenador', 'Executivo', 'Analista', 'Conselheiro'];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[95vh] overflow-y-auto relative p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black text-slate-900">
            {member ? 'Editar Membro' : 'Novo Membro'}
          </h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full transition-all">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Foto Section */}
          <div className="flex flex-col items-center gap-4 py-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <div className="relative">
              <div className="w-32 h-32 rounded-3xl overflow-hidden bg-white shadow-md border-4 border-white ring-1 ring-slate-200">
                {(formData.photoUrl.startsWith('data:') || (formData.photoUrl.startsWith('http') && !formData.photoUrl.includes('picsum'))) ? (
                  <img src={formData.photoUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-200 text-slate-400">
                    <Camera size={40} />
                  </div>
                )}
              </div>
              <label className="absolute -bottom-2 -right-2 p-2 bg-blue-600 text-white rounded-xl shadow-lg cursor-pointer hover:bg-blue-700 transition-all">
                <Camera size={16} />
                <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
              </label>
            </div>
            <p className="text-xs text-slate-500 font-medium">Clique no ícone para alterar a foto</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Nome Completo</label>
              <input
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.name}
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Cargo no Conselho</label>
              <select
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
                value={formData.role}
                onChange={e => setFormData(prev => ({ ...prev, role: e.target.value as Role }))}
              >
                {roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Cargo Profissional</label>
              <input
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.position}
                onChange={e => setFormData(prev => ({ ...prev, position: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Empresa / Organização</label>
              <input
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.organization}
                onChange={e => setFormData(prev => ({ ...prev, organization: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">E-mail</label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.email}
                onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Telefone / WhatsApp</label>
              <input
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.phone}
                onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Breve Biografia</label>
            <textarea
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.bio}
              onChange={e => setFormData(prev => ({ ...prev, bio: e.target.value }))}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-100">
            {member && onDelete && (
              <button
                type="button"
                onClick={() => { if(confirm('Excluir membro?')) onDelete(formData.id); }}
                className="flex items-center justify-center gap-2 px-6 py-3 text-red-600 bg-red-50 hover:bg-red-100 rounded-2xl font-bold transition-all"
              >
                <Trash2 size={18} /> Excluir
              </button>
            )}
            <div className="flex-1" />
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 text-slate-600 font-bold hover:bg-slate-100 rounded-2xl transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-2xl font-black shadow-lg shadow-blue-500/30 hover:bg-blue-700 active:scale-95 transition-all"
            >
              <Save size={18} /> {member ? 'Salvar Alterações' : 'Criar Membro'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MemberEditModal;
