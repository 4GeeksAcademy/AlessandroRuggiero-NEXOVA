'use client';

import { useState, useCallback } from 'react';
import { RecordService } from '@/services/recordService';
import type { Record, RecordCreate, RecordUpdate, ApiError } from '@/types';

interface UseRecordFormOptions {
  initialData?: Record;
  mode: 'create' | 'edit';
  onSuccess?: (record: Record) => void;
}

export function useRecordForm({ initialData, mode, onSuccess }: UseRecordFormOptions) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState<Partial<RecordCreate>>({
    full_name: initialData?.full_name || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    position: initialData?.position || '',
    experience_years: initialData?.experience_years || 0,
    linkedin_url: initialData?.linkedin_url || '',
    cv_url: initialData?.cv_url || '',
  });

  const validateForm = useCallback(() => {
    const errors: string[] = [];
    if (!formData.full_name?.trim()) errors.push('El nombre es obligatorio');
    if (!formData.email?.trim()) errors.push('El email es obligatorio');
    if (!formData.phone?.trim()) errors.push('El teléfono es obligatorio');
    if (!formData.position?.trim()) errors.push('El puesto es obligatorio');
    if (formData.experience_years === undefined || formData.experience_years === null)
      errors.push('Los años de experiencia son obligatorios');
    return errors;
  }, [formData]);

  const submit = useCallback(async () => {
    const errors = validateForm();
    if (errors.length > 0) {
      setError({ message: errors.join('. ') });
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      let result: Record;
      if (mode === 'create') {
        result = await RecordService.createRecord(formData as RecordCreate);
      } else if (initialData) {
        result = await RecordService.updateRecord(initialData.id, formData as RecordUpdate);
      } else {
        throw new Error('No hay datos para editar');
      }

      setSuccess(true);
      if (onSuccess) onSuccess(result);
    } catch (err) {
      setError({
        message: err instanceof Error ? err.message : 'Error al guardar candidatura',
      });
    } finally {
      setLoading(false);
    }
  }, [formData, mode, initialData, onSuccess, validateForm]);

  const updateField = useCallback((field: keyof RecordCreate, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const reset = useCallback(() => {
    setFormData({
      full_name: initialData?.full_name || '',
      email: initialData?.email || '',
      phone: initialData?.phone || '',
      position: initialData?.position || '',
      experience_years: initialData?.experience_years || 0,
      linkedin_url: initialData?.linkedin_url || '',
      cv_url: initialData?.cv_url || '',
    });
    setError(null);
    setSuccess(false);
  }, [initialData]);

  return { formData, loading, error, success, submit, updateField, reset };
}
