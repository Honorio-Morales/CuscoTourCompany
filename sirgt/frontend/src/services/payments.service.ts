import api from './api';
import { ApiResponse, PaginatedResponse, Payment } from '../types';

export const paymentsService = {
  async findAll(page = 1, limit = 10) {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) });
    const response = await api.get<PaginatedResponse<Payment>>(`/payments?${params}`);
    return response.data;
  },

  async findById(id: string) {
    const response = await api.get<ApiResponse<Payment>>(`/payments/${id}`);
    return response.data;
  },

  async register(data: { reservaId: string; monto: number; metodoPago: string; referencia?: string }) {
    const response = await api.post<ApiResponse<Payment>>('/payments', data);
    return response.data;
  },

  async validate(id: string, estado: 'VALIDADO' | 'RECHAZADO', observaciones?: string) {
    const response = await api.patch<ApiResponse<Payment>>(`/payments/${id}/validate`, { estado, observaciones });
    return response.data;
  },
};
