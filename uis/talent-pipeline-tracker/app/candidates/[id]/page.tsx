import { use } from 'react';
import CandidatePageClient from './client';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CandidatePage({ params }: PageProps) {
  const resolvedParams = use(params);
  
  return <CandidatePageClient recordId={resolvedParams.id} />;
}
