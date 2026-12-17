
'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import SearchBar from '@/components/SearchBar';
import FilterBar from '@/components/FilterBar';
import RecordList from '@/components/RecordList';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useRecords } from '@/hooks/useRecords';
import { useSearch } from '@/hooks/useSearch';

function HomeContent() {
  const searchParams = useSearchParams();
  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';
  const stage = searchParams.get('stage') || '';

  const { setSearchTerm, debouncedTerm } = useSearch(search);

  const { records, loading, error } = useRecords({
    search: debouncedTerm,
    status,
    stage,
  });

  const total = records?.length || 0;
  const inProgress = records?.filter(
    (record) => record.status === 'in_progress'
  ).length || 0;
  const selected = records?.filter(
    (record) => record.status === 'selected'
  ).length || 0;
  const discarded = records?.filter(
    (record) => record.status === 'discarded'
  ).length || 0;

  const stats = [
    { label: 'Candidaturas', value: total, icon: '👥', color: 'text-slate-700', bg: 'bg-slate-100' },
    { label: 'En proceso', value: inProgress, icon: '◷', color: 'text-teal-700', bg: 'bg-teal-50' },
    { label: 'Seleccionados', value: selected, icon: '✓', color: 'text-emerald-700', bg: 'bg-emerald-50' },
    { label: 'Descartados', value: discarded, icon: '—', color: 'text-rose-700', bg: 'bg-rose-50' },
  ];

  return (
    <main className="min-h-screen bg-[#f5f8fa]">
      <header className="bg-white border-b border-[#e5ebef]">
        <div className="w-full max-w-[1600px] mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#102b35] flex items-center justify-center text-white font-bold text-lg">
              N
            </div>
            <div>
              <p className="font-bold text-[#102b35] text-lg leading-tight">NEXOVA</p>
              <p className="text-xs text-gray-500 tracking-wider">PEOPLE & TALENT</p>
            </div>
          </div>
          <div className="hidden sm:block text-sm text-gray-500">
            Talent Acquisition
          </div>
        </div>
      </header>

      <div className="w-full max-w-[1600px] mx-auto px-6 lg:px-10 py-9">
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#147d78] mb-2">
              PEOPLE & TALENT / RECRUITMENT
            </p>
            <h1 className="text-3xl font-bold text-[#102b35]">
              Gestión de candidaturas
            </h1>
            <p className="text-gray-500 mt-2">
              Gestiona y supervisa tus procesos de selección.
            </p>
          </div>

          <Link
            href="/candidates/new"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#147d78] text-white rounded-xl font-semibold shadow-sm hover:bg-[#116b67] transition-colors"
          >
            <span className="text-xl leading-none">+</span>
            Nueva candidatura
          </Link>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-[#e5ebef] rounded-xl p-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                <span className={`w-9 h-9 rounded-lg flex items-center justify-center ${stat.bg} ${stat.color}`}>
                  {stat.icon}
                </span>
              </div>
              <p className="text-3xl font-bold text-[#102b35]">
                {loading ? '—' : stat.value}
              </p>
            </div>
          ))}
        </section>

        <section className="bg-white border border-[#e5ebef] rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 lg:px-8 pt-7 pb-6 border-b border-[#edf1f3]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-xl font-bold text-[#102b35]">
                  Pipeline de talento
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Consulta y administra las candidaturas recibidas.
                </p>
              </div>

              <span className="text-sm font-semibold bg-[#dff3ef] text-[#147d78] px-4 py-2 rounded-full w-fit">
                {total} candidaturas
              </span>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[minmax(280px,1fr)_auto] gap-4 items-center">
              <SearchBar
                onSearch={setSearchTerm}
                defaultValue={search}
              />
              <div className="w-full xl:w-auto">
                <FilterBar />
              </div>
            </div>
          </div>

          <div className="px-6 lg:px-8 py-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-5">
                {error.message}
              </div>
            )}

            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className="w-full overflow-x-auto">
                <RecordList records={records} />
              </div>
            )}
          </div>
        </section>

        <footer className="text-xs text-gray-400 mt-8 pb-4">
          Nexova · People & Talent · Talent Acquisition
        </footer>
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <HomeContent />
    </Suspense>
  );
}
