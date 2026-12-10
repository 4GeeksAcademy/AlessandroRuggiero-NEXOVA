'use client';

import RecordDetail from '@/components/RecordDetail';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useRecord } from '@/hooks/useRecord';

interface CandidatePageClientProps {
  recordId: string;
}

export default function CandidatePageClient({ recordId }: CandidatePageClientProps) {
  const { record, loading, error } = useRecord(recordId);

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error.message}
          </div>
        </div>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto text-center text-gray-500">
          Candidatura no encontrada
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <RecordDetail record={record} />
      </div>
    </div>
  );
}
