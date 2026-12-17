'use client';

import { useState, useEffect, useCallback } from 'react';
import { RecordService } from '@/services/recordService';
import type { Record, ApiError } from '@/types';

interface UseRecordsOptions {
  search?: string;
  status?: string;
  stage?: string;
}

export function useRecords(options?: UseRecordsOptions) {
  const [records, setRecords] = useState<Record[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  const fetchRecords = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await RecordService.getRecords({
        search: options?.search,
        status: options?.status,
        stage: options?.stage,
      });
      setRecords(Array.isArray(data) ? data : []);
    } catch (err) {
      setError({
        message: err instanceof Error ? err.message : 'Error al obtener candidaturas',
        status: 500,
      });
      setRecords([]);
    } finally {
      setLoading(false);
    }
  }, [options?.search, options?.status, options?.stage]);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  return { records, loading, error, refetch: fetchRecords };
}
