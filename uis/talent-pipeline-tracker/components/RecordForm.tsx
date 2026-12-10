
'use client';

import { useState } from 'react';
import { useRecordForm } from '@/hooks/useRecordForm';
import { useToast } from '@/components/Toast';
import type { Record } from '@/types';

interface RecordFormProps {
  initialData?: Record;
  mode: 'create' | 'edit';
  onSuccess?: (record: Record) => void;
  onCancel?: () => void;
}

export default function RecordForm({
  initialData,
  mode,
  onSuccess,
  onCancel,
}: RecordFormProps) {
  const { formData, loading, error, submit, updateField } = useRecordForm({
    initialData,
    mode,
    onSuccess,
  });

  const { success: showSuccess } = useToast();
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    try {
      await submit();

      if (!error) {
        showSuccess(
          mode === 'create'
            ? 'Candidato registrado correctamente'
            : 'Candidatura actualizada correctamente'
        );
      }
    } catch {
      setSubmitError('No se pudo guardar la candidatura. Inténtalo de nuevo.');
    }
  };

  const inputClass =
    'w-full rounded-xl border border-[#dce5e9] bg-[#fbfcfd] px-4 py-3 text-sm text-[#102b35] outline-none transition placeholder:text-[#a0adb4] focus:border-[#147d78] focus:bg-white focus:ring-4 focus:ring-[#147d78]/10 disabled:cursor-not-allowed disabled:opacity-60';

  const labelClass =
    'mb-2 block text-sm font-semibold text-[#344b55]';

  const title =
    mode === 'create' ? 'Datos del candidato' : 'Editar datos del candidato';

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-8">
      <div className="border-b border-[#e5ebef] pb-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-full bg-[#dff3ef] px-3 py-1 text-xs font-semibold text-[#147d78]">
            {mode === 'create' ? 'NUEVO REGISTRO' : 'EDICIÓN'}
          </span>
        </div>

        <h2 className="text-xl font-bold text-[#102b35]">{title}</h2>
        <p className="mt-1 text-sm text-[#71818b]">
          {mode === 'create'
            ? 'Completa la información para incorporar al candidato al proceso de selección.'
            : 'Actualiza la información del candidato.'}
        </p>
      </div>

      {(error || submitError) && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <p className="font-semibold">No se pudo completar la operación</p>
          <p className="mt-1">{submitError || error?.message}</p>
        </div>
      )}

      <section className="space-y-5">
        <div>
          <h3 className="text-base font-bold text-[#102b35]">
            Información personal
          </h3>
          <p className="mt-1 text-sm text-[#71818b]">
            Datos de contacto e identificación.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className={labelClass}>Nombre completo *</label>
            <input
              type="text"
              value={formData.full_name || ''}
              onChange={(e) => updateField('full_name', e.target.value)}
              className={inputClass}
              placeholder="Ej. María García López"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className={labelClass}>Correo electrónico *</label>
            <input
              type="email"
              value={formData.email || ''}
              onChange={(e) => updateField('email', e.target.value)}
              className={inputClass}
              placeholder="nombre@correo.com"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className={labelClass}>Teléfono *</label>
            <input
              type="tel"
              value={formData.phone || ''}
              onChange={(e) => updateField('phone', e.target.value)}
              className={inputClass}
              placeholder="Número de contacto"
              required
              disabled={loading}
            />
          </div>
        </div>
      </section>

      <div className="border-t border-[#e5ebef]" />

      <section className="space-y-5">
        <div>
          <h3 className="text-base font-bold text-[#102b35]">
            Perfil profesional
          </h3>
          <p className="mt-1 text-sm text-[#71818b]">
            Información sobre el puesto y la experiencia del candidato.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className={labelClass}>Puesto al que aplica *</label>
            <input
              type="text"
              value={formData.position || ''}
              onChange={(e) => updateField('position', e.target.value)}
              className={inputClass}
              placeholder="Ej. Frontend Developer"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className={labelClass}>Años de experiencia *</label>
            <input
              type="number"
              min="0"
              max="50"
              value={formData.experience_years ?? 0}
              onChange={(e) =>
                updateField('experience_years', Number(e.target.value))
              }
              className={inputClass}
              required
              disabled={loading}
            />
          </div>
        </div>
      </section>

      <div className="border-t border-[#e5ebef]" />

      <section className="space-y-5">
        <div>
          <h3 className="text-base font-bold text-[#102b35]">
            Enlaces profesionales
          </h3>
          <p className="mt-1 text-sm text-[#71818b]">
            Añade el perfil de LinkedIn y el currículum, si están disponibles.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5">
          <div>
            <label className={labelClass}>Perfil de LinkedIn</label>
            <input
              type="url"
              value={formData.linkedin_url || ''}
              onChange={(e) => updateField('linkedin_url', e.target.value)}
              className={inputClass}
              placeholder="https://linkedin.com/in/..."
              disabled={loading}
            />
          </div>

          <div>
            <label className={labelClass}>Enlace al currículum (CV)</label>
            <input
              type="url"
              value={formData.cv_url || ''}
              onChange={(e) => updateField('cv_url', e.target.value)}
              className={inputClass}
              placeholder="https://..."
              disabled={loading}
            />
          </div>
        </div>
      </section>

      <div className="flex flex-col-reverse gap-3 border-t border-[#e5ebef] pt-6 sm:flex-row sm:justify-end">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-xl border border-[#dce5e9] px-6 py-3 text-sm font-semibold text-[#52636c] transition hover:bg-[#f5f8fa] disabled:opacity-50"
          >
            Cancelar
          </button>
        )}

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-[#147d78] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#106963] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading
            ? 'Guardando...'
            : mode === 'create'
              ? '＋ Registrar candidato'
              : 'Guardar cambios'}
        </button>
      </div>
    </form>
  );
}

