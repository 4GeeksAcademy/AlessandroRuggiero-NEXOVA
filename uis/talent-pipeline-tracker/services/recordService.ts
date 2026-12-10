import { ApiClient } from './api';
import type { Record, RecordCreate, RecordUpdate, RecordPatch } from '@/types';

interface ApiListResponse {
  total: number;
  page: number;
  limit: number;
  data: Record[];
}

export class RecordService {
  static async getRecords(params?: {
    search?: string;
    status?: string;
    stage?: string;
  }): Promise<Record[]> {
    const query = new URLSearchParams();
    if (params?.search) query.append('search', params.search);
    if (params?.status) query.append('status', params.status);
    if (params?.stage) query.append('stage', params.stage);

    const endpoint = `/records${query.toString() ? `?${query.toString()}` : ''}`;
    const response = await ApiClient.get<ApiListResponse>(endpoint);
    return response.data || [];
  }

  static async getRecord(id: string): Promise<Record> {
    return ApiClient.get<Record>(`/records/${id}`);
  }

  static async createRecord(data: RecordCreate): Promise<Record> {
    return ApiClient.post<Record>('/records', data);
  }

  static async updateRecord(id: string, data: RecordUpdate): Promise<Record> {
    return ApiClient.put<Record>(`/records/${id}`, data);
  }

  static async updateStatus(id: string, status: string): Promise<Record> {
    return ApiClient.patch<Record>(`/records/${id}`, { status });
  }

  static async updateStage(id: string, stage: string): Promise<Record> {
    return ApiClient.patch<Record>(`/records/${id}`, { stage });
  }
}

