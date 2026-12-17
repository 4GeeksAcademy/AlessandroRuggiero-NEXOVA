
'use client';

import { useState } from 'react';
import Link from 'next/link';
import RecordForm from './RecordForm';
import NotesList from './NotesList';
import type { Record as CandidateRecord } from '@/types';

interface RecordDetailProps {
  record: CandidateRecord;
}

const statusLabels: Record<string, string> = {
  received: 'Recibida',
  in_progress: 'En proceso',
  selected: 'Seleccionada',
  discarded: 'Descartada',
};

const stageLabels: Record<string, string> = {
  pending: 'Pendiente',
  review: 'Revisión de CV',
  personal_interview: 'Entrevista personal',
  technical_interview: 'Entrevista técnica',
  offer_presented: 'Oferta presentada',
};

const statusStyles: Record<string, string> = {
  received: 'bg-blue-50 text-blue-700',
  in_progress: 'bg-amber-50 text-amber-700',
  selected: 'bg-emerald-50 text-emerald-700',
  discarded: 'bg-red-50 text-red-700',
};

export default function RecordDetail({ record }: RecordDetailProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<CandidateRecord>(record);

  const handleEditSuccess = (updatedRecord: CandidateRecord) => {
    setCurrentRecord(updatedRecord);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="mx-auto max-w-4xl">
        <RecordForm
          initialData={currentRecord}
          mode="edit"
          onSuccess={handleEditSuccess}
          onCancel={() => setIsEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-2xl border border-[#e5ebef] bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="text-sm font-medium text-[#147d78] hover:underline"
          >
            ← Volver al listado
          </Link>

          <button
            onClick={() => setIsEditing(true)}
            className="rounded-lg bg-[#147d78] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#116b67]"
          >
            Editar candidatura
          </button>
        </div>

        <div className="mb-8">
          <p className="mb-2 text-sm font-medium uppercase tracking-wide text-[#71818b]">
            Perfil del candidato
          </p>

          <h1 className="text-2xl font-bold text-[#102b35] sm:text-3xl">
            {currentRecord.full_name}
          </h1>

          <p className="mt-2 text-[#71818b]">
            {currentRecord.position}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                statusStyles[currentRecord.status] || 'bg-gray-100 text-gray-700'
              }`}
            >
              {statusLabels[currentRecord.status] || currentRecord.status}
            </span>

            <span className="rounded-full bg-[#dff3ef] px-3 py-1 text-xs font-semibold text-[#147d78]">
              {stageLabels[currentRecord.stage] || currentRecord.stage}
            </span>
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-6 border-t border-[#e5ebef] pt-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[#71818b]">
              Correo electrónico
            </p>
            <p className="mt-1 text-sm font-medium text-[#102b35]">
              {currentRecord.email || 'No especificado'}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[#71818b]">
              Teléfono
            </p>
            <p className="mt-1 text-sm font-medium text-[#102b35]">
              {currentRecord.phone || 'No especificado'}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[#71818b]">
              Puesto de interés
            </p>
            <p className="mt-1 text-sm font-medium text-[#102b35]">
              {currentRecord.position || 'No especificado'}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[#71818b]">
              Años de experiencia
            </p>
            <p className="mt-1 text-sm font-medium text-[#102b35]">
              {currentRecord.experience_years ?? 'No especificado'}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[#71818b]">
              LinkedIn
            </p>
            {currentRecord.linkedin_url ? (
              <a
                href={currentRecord.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block break-all text-sm font-medium text-[#147d78] hover:underline"
              >
                Ver perfil
              </a>
            ) : (
              <p className="mt-1 text-sm text-[#71818b]">No especificado</p>
            )}
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[#71818b]">
              Currículum
            </p>
            {currentRecord.cv_url ? (
              <a
                href={currentRecord.cv_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm font-medium text-[#147d78] hover:underline"
              >
                Ver currículum
              </a>
            ) : (
              <p className="mt-1 text-sm text-[#71818b]">No especificado</p>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-[#e5ebef] pt-5 text-xs text-[#71818b]">
          <p>
            Fecha de candidatura:{' '}
            {currentRecord.applied_at
              ? new Date(currentRecord.applied_at).toLocaleDateString('es-ES')
              : 'No disponible'}
          </p>
          <p className="mt-1">
            Última actualización:{' '}
            {currentRecord.updated_at
              ? new Date(currentRecord.updated_at).toLocaleDateString('es-ES')
              : 'No disponible'}
          </p>
        </div>
      </div>

      <NotesList recordId={currentRecord.id} />
    </div>
  );
}
