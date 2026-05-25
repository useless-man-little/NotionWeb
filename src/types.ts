export interface Note {
  id: string;
  title: string;
  content: string;
  notebookId: string | null;
  isStarred: boolean;
  isArchived: boolean;
  isTrashed: boolean;
  createdAt: number;
  updatedAt: number;
  tags: string[];
}

export interface Notebook {
  id: string;
  name: string;
  createdAt: number;
}

export type ViewFilter = 'all' | 'starred' | 'archive' | 'trash' | 'notebook' | 'tag';

export interface AuthorProfile {
  name: string;
  title: string;
}
