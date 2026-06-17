import api from './api';
import { ApiResponse, PaginatedResponse, Ticket } from '../types';

export const ticketsService = {
  async findAll(page = 1, limit = 10) {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) });
    const response = await api.get<PaginatedResponse<Ticket>>(`/tickets?${params}`);
    return response.data;
  },

  async findById(id: string) {
    const response = await api.get<ApiResponse<Ticket>>(`/tickets/${id}`);
    return response.data;
  },

  async create(data: { asunto: string; descripcion: string; prioridad?: string }) {
    const response = await api.post<ApiResponse<Ticket>>('/tickets', data);
    return response.data;
  },

  async update(id: string, data: Partial<Ticket>) {
    const response = await api.patch<ApiResponse<Ticket>>(`/tickets/${id}`, data);
    return response.data;
  },

  async addComment(id: string, contenido: string) {
    const response = await api.post<ApiResponse<Ticket>>(`/tickets/${id}/comments`, { contenido });
    return response.data;
  },
};
