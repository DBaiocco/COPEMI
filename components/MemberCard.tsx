
import React from 'react';
import { Member } from '../types';
import { Mail, Phone, ArrowUpRight, Edit3 } from 'lucide-react';

interface MemberCardProps {
  member: Member;
  onClick: () => void;
  isAdmin?: boolean;
  onEditClick?: (e: React.MouseEvent) => void;
}

const MemberCard: React.FC<MemberCardProps> = ({ member, onClick, isAdmin, onEditClick }) => {
  const isHighLevel = member.role === 'Coordenador' || member.role === 'Vice-Coordenador';
  
  const getRoleTheme = () => {
    switch (member.role) {
      case 'Coordenador': return 'amber';
      case 'Vice-Coordenador': return 'blue';
      case 'Executivo': return 'purple';
      case 'Analista': return 'indigo';
      default: return 'slate';
    }
  };

  const theme = getRoleTheme();
  const shouldShowPhoto = member.photoUrl.startsWith('data:') || 
                         (member.photoUrl.startsWith('http') && !member.photoUrl.includes('picsum'));

  return (
    <div 
      onClick={onClick}
      className={`group relative bg-white rounded-3xl p-6 shadow-sm border border-slate-200/60 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer overflow-hidden ${
        isHighLevel ? 'ring-1 ring-blue-500/10' : ''
      }`}
    >
      {/* Background Decorative Element */}
      <div className={`absolute top-0 right-0 w-24 h-24 bg-${theme}-500/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700`} />

      {/* Admin Badge */}
      {isAdmin && (
        <button 
          onClick={onEditClick}
          className="absolute top-4 right-4 z-10 p-2 bg-blue-600 text-white rounded-xl shadow-lg hover:scale-110 active:scale-95 transition-all"
          title="Editar este membro"
        >
          <Edit3 size={16} />
        </button>
      )}

      <div className="flex flex-col items-center">
        <div className="relative mb-6">
          <div className={`w-28 h-28 rounded-3xl p-1.5 overflow-hidden bg-white shadow-xl ring-1 transition-all group-hover:rotate-3 duration-500 ${
            member.role === 'Coordenador' ? 'ring-amber-200' :
            member.role === 'Vice-Coordenador' ? 'ring-blue-200' :
            'ring-slate-100'
          }`}>
            {shouldShowPhoto ? (
              <img src={member.photoUrl} alt={member.name} className="w-full h-full object-cover rounded-2xl" />
            ) : (
              <div className={`w-full h-full flex items-center justify-center rounded-2xl text-2xl font-black text-white bg-gradient-to-br ${
                member.role === 'Coordenador' ? 'from-amber-400 to-orange-500' :
                member.role === 'Vice-Coordenador' ? 'from-blue-400 to-indigo-500' :
                'from-slate-400 to-slate-500'
              }`}>
                {member.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
              </div>
            )}
          </div>
          
          {isHighLevel && !isAdmin && (
            <div className={`absolute -top-2 -right-2 bg-${theme}-500 text-white p-2 rounded-xl shadow-lg animate-pulse`}>
               <ArrowUpRight size={14} strokeWidth={3} />
            </div>
          )}
        </div>

        <div className="text-center space-y-2 w-full">
          <div className="inline-flex items-center gap-1.5">
             <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest ${
              member.role === 'Coordenador' ? 'bg-amber-100 text-amber-700' :
              member.role === 'Vice-Coordenador' ? 'bg-blue-100 text-blue-700' :
              member.role === 'Executivo' ? 'bg-purple-100 text-purple-700' :
              'bg-slate-100 text-slate-700'
            }`}>
              {member.role}
            </span>
          </div>
          
          <h3 className="font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-tight text-lg line-clamp-1">
            {member.name}
          </h3>
          
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-blue-700 line-clamp-1">{member.position}</p>
            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-tight line-clamp-1">{member.organization}</p>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-slate-100 w-full flex items-center justify-between">
          <div className="flex gap-2">
            {member.email && <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400"><Mail size={14} /></div>}
            {member.phone && <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400"><Phone size={14} /></div>}
          </div>
          <div className="text-[10px] font-black text-slate-300 group-hover:text-blue-600 uppercase tracking-widest flex items-center gap-1 transition-all">
            Detalhes <ArrowUpRight size={12} strokeWidth={3} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberCard;
