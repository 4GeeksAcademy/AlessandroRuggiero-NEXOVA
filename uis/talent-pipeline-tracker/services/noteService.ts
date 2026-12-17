import { ApiClient } from './api';
import type { Note, NoteCreate } from '@/types';

interface ApiNotesResponse {
  data: Note[];
  meta: {
    total: number;
  };
}

export class NoteService {
  static async getNotes(recordId: string): Promise<Note[]> {
    const response = await ApiClient.get<ApiNotesResponse>(`/records/${recordId}/notes`);
    return response.data || [];
  }

  static async createNote(recordId: string, data: NoteCreate): Promise<Note> {
    return ApiClient.post<Note>(`/records/${recordId}/notes`, data);
  }

  static async deleteNote(recordId: string, noteId: string): Promise<void> {
    await ApiClient.delete<void>(`/records/${recordId}/notes/${noteId}`);
  }
}
