import api from './api';
import { ApiResponse, PaginatedResponse, Tour } from '../types';

export const toursService = {
  async findAll(page = 1, limit = 10, publicado?: boolean) {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (publicado !== undefined) params.append('publicado', String(publicado));

    const response = await api.get<PaginatedResponse<Tour>>(`/tours?${params}`);
    return response.data;
  },

  async findById(id: string) {
    const response = await api.get<ApiResponse<Tour>>(`/tours/${id}`);
    return response.data;
  },

  async create(data: Omit<Tour, 'id' | 'publicado' | 'createdAt' | 'updatedAt'>) {
    const response = await api.post<ApiResponse<Tour>>('/tours', data);
    return response.data;
  },

  async update(id: string, data: Partial<Tour>) {
    const response = await api.patch<ApiResponse<Tour>>(`/tours/${id}`, data);
    return response.data;
  },

  async delete(id: string) {
    const response = await api.delete<ApiResponse<null>>(`/tours/${id}`);
    return response.data;
  },

  async publish(id: string) {
    const response = await api.patch<ApiResponse<Tour>>(`/tours/${id}/publish`);
    return response.data;
  },
};
