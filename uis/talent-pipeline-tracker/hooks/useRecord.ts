'use client';

import { useState, useEffect } from 'react';
import { RecordService } from '@/services/recordService';
import type { Record, ApiError } from '@/types';

export function useRecord(id: string) {
  const [record, setRecord] = useState<Record | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);

  useEffect(() => {
    const fetchRecord = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await RecordService.getRecord(id);
        setRecord(data);
      } catch (err) {
        setError({
          message: err instanceof Error ? err.message : 'Error al obtener candidatura',
          status: 500,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchRecord();
  }, [id]);

  return { record, loading, error };
}
