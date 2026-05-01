export interface Todo {
  id: number;
  title: string;
  category: 'munka' | 'tanulás' | 'személyes' | 'egyéb';
  priority: 'alacsony' | 'közepes' | 'magas';
  deadline: string;
  completed: boolean;
  createdAt: string;
}

export type FilterCategory = 'mind' | 'munka' | 'tanulás' | 'személyes' | 'egyéb';
export type FilterPriority = 'mind' | 'alacsony' | 'közepes' | 'magas';
export type FilterStatus = 'mind' | 'aktív' | 'kész';
