import api from './api';
import { ApiResponse, PaginatedResponse, Reservation } from '../types';

export const reservationsService = {
  async findAll(page = 1, limit = 10) {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) });
    const response = await api.get<PaginatedResponse<Reservation>>(`/reservations?${params}`);
    return response.data;
  },

  async findById(id: string) {
    const response = await api.get<ApiResponse<Reservation>>(`/reservations/${id}`);
    return response.data;
  },

  async create(data: { tourId: string; fechaViaje: string; participantes: number; notas?: string }) {
    const response = await api.post<ApiResponse<Reservation>>('/reservations', data);
    return response.data;
  },

  async confirm(id: string) {
    const response = await api.patch<ApiResponse<Reservation>>(`/reservations/${id}/confirm`);
    return response.data;
  },

  async cancel(id: string) {
    const response = await api.patch<ApiResponse<Reservation>>(`/reservations/${id}/cancel`);
    return response.data;
  },
};
