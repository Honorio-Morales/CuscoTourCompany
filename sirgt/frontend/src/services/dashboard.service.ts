import api from './api';
import { ApiResponse, DashboardKpi } from '../types';

export const dashboardService = {
  async getKpis() {
    const response = await api.get<ApiResponse<DashboardKpi>>('/dashboard/kpis');
    return response.data;
  },

  async getMonthlyReservations(year?: number) {
    const params = year ? `?year=${year}` : '';
    const response = await api.get<ApiResponse<{ month: number; count: number; revenue: number }[]>>(
      `/dashboard/monthly-reservations${params}`
    );
    return response.data;
  },

  async getRecentReservations() {
    const response = await api.get<ApiResponse<any[]>>('/dashboard/recent-reservations');
    return response.data;
  },
};
