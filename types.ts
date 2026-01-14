
export type Role = 'Coordenador' | 'Vice-Coordenador' | 'Executivo' | 'Analista' | 'Conselheiro';

export interface Member {
  id: string;
  name: string;
  role: Role;
  position: string;
  organization: string;
  email?: string;
  phone?: string;
  bio: string;
  photoUrl: string;
}

export interface FilterState {
  search: string;
  role: Role | 'Todos';
}
