'use client';

import { useState, useEffect, useCallback } from 'react';
import { NoteService } from '@/services/noteService';
import type { Note, ApiError } from '@/types';

export function useNotes(recordId: string) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const fetchNotes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await NoteService.getNotes(recordId);
      setNotes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError({
        message: err instanceof Error ? err.message : 'Error al obtener notas',
      });
      setNotes([]);
    } finally {
      setLoading(false);
    }
  }, [recordId]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const addNote = useCallback(
    async (content: string) => {
      try {
        setError(null);
        const newNote = await NoteService.createNote(recordId, { content });
        setNotes((prev) => [...prev, newNote]);
        return newNote;
      } catch (err) {
        setError({
          message: err instanceof Error ? err.message : 'Error al crear nota',
        });
        throw err;
      }
    },
    [recordId]
  );

  const deleteNote = useCallback(
    async (noteId: string) => {
      try {
        setError(null);
        await NoteService.deleteNote(recordId, noteId);
        setNotes((prev) => prev.filter((note) => note.id !== noteId));
      } catch (err) {
        setError({
          message: err instanceof Error ? err.message : 'Error al eliminar nota',
        });
        throw err;
      }
    },
    [recordId]
  );

  return { notes, loading, error, addNote, deleteNote, refetch: fetchNotes };
}
