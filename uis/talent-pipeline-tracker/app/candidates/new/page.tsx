
'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import RecordForm from '@/components/RecordForm';
import type { Record } from '@/types';

export default function NewCandidatePage() {
  const router = useRouter();

  const handleSuccess = (record: Record) => {
    router.push(`/candidates/${record.id}`);
  };

  return (
    <main className="min-h-screen bg-[#f5f8fa]">
      <header className="border-b border-[#e5ebef] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#147d78] text-xl font-bold text-white">
              N
            </div>
            <div>
              <p className="text-sm font-bold tracking-wide text-[#102b35]">
                NEXOVA
              </p>
              <p className="text-xs text-[#71818b]">PEOPLE & TALENT</p>
            </div>
          </div>

          <Link
            href="/"
            className="rounded-lg border border-[#e5ebef] px-4 py-2 text-sm font-medium text-[#52636c] transition hover:border-[#147d78] hover:bg-[#dff3ef] hover:text-[#147d78]"
          >
            ← Volver a candidaturas
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#147d78]">
            Gestión de talento
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[#102b35]">
            Agregar nuevo candidato
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#71818b]">
            Registra los datos del candidato y crea una nueva candidatura
            en el pipeline de selección.
          </p>
        </div>

        <div className="rounded-2xl border border-[#e5ebef] bg-white p-6 shadow-sm sm:p-8">
          <RecordForm mode="create" onSuccess={handleSuccess} />
        </div>

        <p className="mt-5 text-center text-xs text-[#71818b]">
          Nexova People & Talent · Gestión de candidaturas
        </p>
      </section>
    </main>
  );
}

