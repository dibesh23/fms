export interface Note {
  id: string;
  title: string;
  description: string;
  colorLabel?: string | null;
  isPinned: boolean;
  isArchived: boolean;
  createdAt: string;
}

export interface NoteFormValues {
  title: string;
  description: string;
  colorLabel?: string;
}
