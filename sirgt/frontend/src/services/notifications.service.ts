import api from './api';
import { ApiResponse } from '../types';

export interface Notification {
  id: string;
  usuarioId: string;
  titulo: string;
  mensaje: string;
  leido: boolean;
  tipo?: string;
  createdAt: string;
}

export interface NotificationsResponse {
  notifications: Notification[];
  total: number;
  unread: number;
  page: number;
  limit: number;
}

export const notificationsService = {
  async findAll(page = 1, limit = 20) {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) });
    const response = await api.get<ApiResponse<NotificationsResponse>>(`/notifications?${params}`);
    return response.data;
  },

  async markAsRead(id: string) {
    const response = await api.patch<ApiResponse<null>>(`/notifications/${id}/read`);
    return response.data;
  },

  async markAllAsRead() {
    const response = await api.patch<ApiResponse<null>>('/notifications/read-all');
    return response.data;
  },
};
