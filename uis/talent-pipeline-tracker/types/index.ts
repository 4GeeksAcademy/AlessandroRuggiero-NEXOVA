export type RecordStatus = 'received' | 'in_progress' | 'selected' | 'discarded';
export type RecordStage = 'pending' | 'review' | 'personal_interview' | 'technical_interview' | 'offer_presented';

export interface Record {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  position: string;
  experience_years: number;
  linkedin_url: string | null;
  cv_url: string | null;
  status: RecordStatus;
  stage: RecordStage;
  notes_count: number;
  applied_at: string;
  updated_at: string;
}

export interface RecordCreate {
  full_name: string;
  email: string;
  phone: string;
  position: string;
  experience_years: number;
  linkedin_url?: string | null;
  cv_url?: string | null;
}

export interface RecordUpdate extends Partial<RecordCreate> {}

export interface RecordPatch {
  status?: RecordStatus;
  stage?: RecordStage;
}

export interface Note {
  id: string;
  content: string;
  created_at: string;
}

export interface NoteCreate {
  content: string;
}

export interface ApiError {
  message: string;
  status?: number;
}
