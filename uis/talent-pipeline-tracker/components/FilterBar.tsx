
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import type { RecordStatus, RecordStage } from '@/types';

const STATUSES: { value: RecordStatus; label: string }[] = [
  { value: 'received', label: 'Recibida' },
  { value: 'in_progress', label: 'En proceso' },
  { value: 'selected', label: 'Seleccionada' },
  { value: 'discarded', label: 'Descartada' },
];

const STAGES: { value: RecordStage; label: string }[] = [
  { value: 'pending', label: 'Pendiente' },
  { value: 'review', label: 'Revisión de CV' },
  { value: 'personal_interview', label: 'Entrevista personal' },
  { value: 'technical_interview', label: 'Entrevista técnica' },
  { value: 'offer_presented', label: 'Oferta presentada' },
];

export default function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentStatus = searchParams.get('status') || '';
  const currentStage = searchParams.get('stage') || '';
  const hasFilters = Boolean(currentStatus || currentStage);

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());

      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }

      const query = params.toString();
      router.push(query ? `/?${query}` : '/');
    },
    [searchParams, router]
  );

  const handleClear = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('status');
    params.delete('stage');

    const query = params.toString();
    router.push(query ? `/?${query}` : '/');
  }, [searchParams, router]);

  const selectClass =
    'min-w-0 w-full appearance-none rounded-xl border border-[#e5ebef] bg-white px-4 py-3 pr-10 text-sm font-medium text-[#344b55] outline-none transition hover:border-[#b8d5d2] focus:border-[#147d78] focus:ring-4 focus:ring-[#147d78]/10';

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <div className="w-full sm:max-w-[220px]">
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#71818b]">
          Estado de candidatura
        </label>
        <div className="relative">
          <select
            value={currentStatus}
            onChange={(e) => updateFilter('status', e.target.value)}
            className={selectClass}
          >
            <option value="">Todos los estados</option>
            {STATUSES.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#71818b]">
            ▾
          </span>
        </div>
      </div>

      <div className="w-full sm:max-w-[240px]">
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#71818b]">
          Etapa del proceso
        </label>
        <div className="relative">
          <select
            value={currentStage}
            onChange={(e) => updateFilter('stage', e.target.value)}
            className={selectClass}
          >
            <option value="">Todas las etapas</option>
            {STAGES.map((stage) => (
              <option key={stage.value} value={stage.value}>
                {stage.label}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#71818b]">
            ▾
          </span>
        </div>
      </div>

      {hasFilters && (
        <button
          type="button"
          onClick={handleClear}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#dce5e9] px-4 py-3 text-sm font-semibold text-[#52636c] transition hover:border-[#147d78] hover:bg-[#dff3ef] hover:text-[#147d78]"
        >
          <span>×</span>
          Limpiar filtros
        </button>
      )}
    </div>
  );
}
