
'use client';

import Link from 'next/link';
import type { Record as CandidateRecord } from '@/types';

interface RecordListProps {
  records: CandidateRecord[];
}

const statusStyles: Record<string, string> = {
  received: 'bg-blue-50 text-blue-700 ring-blue-100',
  in_progress: 'bg-amber-50 text-amber-700 ring-amber-100',
  selected: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  discarded: 'bg-rose-50 text-rose-700 ring-rose-100',
};

const statusLabels: Record<string, string> = {
  received: 'Recibido',
  in_progress: 'En proceso',
  selected: 'Seleccionado',
  discarded: 'Descartado',
};

const stageLabels: Record<string, string> = {
  pending: 'Pendiente',
  review: 'Revisión',
  personal_interview: 'Entrevista personal',
  technical_interview: 'Entrevista técnica',
  offer_presented: 'Oferta presentada',
};

export default function RecordList({ records }: RecordListProps) {
  if (records.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-teal-50 flex items-center justify-center text-2xl">
          👥
        </div>
        <h3 className="text-lg font-semibold text-[#102b35]">
          No hay candidaturas
        </h3>
        <p className="text-sm text-gray-500 mt-2">
          Todavía no hay resultados para mostrar.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="px-4 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Candidato/a
            </th>
            <th className="px-4 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400 hidden sm:table-cell">
              Puesto
            </th>
            <th className="px-4 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Estado
            </th>
            <th className="px-4 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400 hidden lg:table-cell">
              Etapa
            </th>
            <th className="px-4 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400 text-center hidden md:table-cell">
              Notas
            </th>
            <th className="px-4 py-4 text-xs font-semibold uppercase tracking-wider text-gray-400 text-right">
              Acción
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-50">
          {records.map((record) => {
            const initials = record.full_name
              .split(' ')
              .filter(Boolean)
              .slice(0, 2)
              .map((part) => part[0])
              .join('')
              .toUpperCase();

            return (
              <tr
                key={record.id}
                className="group hover:bg-[#f8fbfb] transition-colors"
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3 min-w-[190px]">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-[#e7f4f2] text-[#147d78] flex items-center justify-center text-sm font-bold">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-[#102b35] truncate">
                        {record.full_name}
                      </p>
                      <p className="text-xs text-gray-400 truncate mt-1">
                        {record.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-4 hidden sm:table-cell">
                  <span className="text-sm text-gray-600">
                    {record.position || 'No especificado'}
                  </span>
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ring-inset ${
                      statusStyles[record.status] ||
                      'bg-gray-100 text-gray-600 ring-gray-200'
                    }`}
                  >
                    {statusLabels[record.status] || record.status}
                  </span>
                </td>

                <td className="px-4 py-4 hidden lg:table-cell">
                  <span className="text-sm text-gray-600">
                    {stageLabels[record.stage] || record.stage}
                  </span>
                </td>

                <td className="px-4 py-4 text-center hidden md:table-cell">
                  <span className="inline-flex min-w-7 h-7 items-center justify-center rounded-lg bg-gray-100 text-gray-600 text-xs font-semibold">
                    {record.notes_count}
                  </span>
                </td>

                <td className="px-4 py-4 text-right">
                  <Link
                    href={`/candidates/${record.id}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#147d78] hover:text-[#102b35] transition-colors"
                  >
                    Ver perfil
                    <span aria-hidden="true">→</span>
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
