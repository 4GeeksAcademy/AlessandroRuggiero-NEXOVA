'use client';

import { useState } from 'react';
import { useNotes } from '@/hooks/useNotes';
import { useToast } from '@/components/Toast';
import LoadingSpinner from './LoadingSpinner';

interface NotesListProps {
  recordId: string;
}

export default function NotesList({ recordId }: NotesListProps) {
  const { notes, loading, error, addNote, deleteNote } = useNotes(recordId);
  const { success: showSuccess, error: showError } = useToast();
  const [newNoteContent, setNewNoteContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteContent.trim()) return;

    try {
      setSubmitting(true);
      await addNote(newNoteContent);
      setNewNoteContent('');
      showSuccess('Nota añadida correctamente');
    } catch {
      showError('Error al añadir nota');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    try {
      setDeleting(noteId);
      await deleteNote(noteId);
      setConfirmDelete(null);
      showSuccess('Nota eliminada correctamente');
    } catch {
      showError('Error al eliminar nota');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-2xl font-bold mb-6 text-gray-900">Notas</h3>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6">
          <p className="font-semibold">Error</p>
          <p>{error.message}</p>
        </div>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="mb-6">
            <div className="mb-4 max-h-96 overflow-y-auto">
              {notes.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No hay notas</p>
              ) : (
                <div className="space-y-3">
                  {notes.map((note) => (
                    <div key={note.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <p className="text-sm text-gray-500 font-semibold">
                          {new Date(note.created_at).toLocaleDateString('es-ES', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                        {confirmDelete === note.id ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleDeleteNote(note.id)}
                              disabled={deleting === note.id}
                              className="text-xs px-2 py-1 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
                            >
                              {deleting === note.id ? 'Eliminando...' : 'Confirmar'}
                            </button>
                            <button
                              onClick={() => setConfirmDelete(null)}
                              className="text-xs px-2 py-1 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                            >
                              Cancelar
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmDelete(note.id)}
                            className="text-xs text-red-600 hover:text-red-800 hover:underline font-semibold transition-colors"
                          >
                            Eliminar
                          </button>
                        )}
                      </div>
                      <p className="text-gray-700 whitespace-pre-wrap text-sm">{note.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <form onSubmit={handleAddNote} className="border-t pt-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Nueva nota</label>
            <textarea
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
              placeholder="Escribe una nota..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent h-24 resize-none"
              disabled={submitting}
            />
            <button
              type="submit"
              disabled={submitting || !newNoteContent.trim()}
              className="mt-3 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
            >
              {submitting ? 'Guardando...' : 'Añadir nota'}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

