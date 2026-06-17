import api from './api';
import { AuthResponse, ApiResponse, User } from '../types';

export const authService = {
  async register(data: {
    email: string;
    password: string;
    nombre: string;
    apellido: string;
    documento: string;
    telefono: string;
    direccion?: string;
  }) {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/register', data);
    return response.data;
  },

  async login(data: { email: string; password: string }) {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/login', data);
    return response.data;
  },

  async refreshToken(refreshToken: string) {
    const response = await api.post<ApiResponse<{ accessToken: string; refreshToken: string }>>(
      '/auth/refresh-token',
      { refreshToken }
    );
    return response.data;
  },

  async forgotPassword(email: string) {
    const response = await api.post<ApiResponse<null>>('/auth/forgot-password', { email });
    return response.data;
  },

  async resetPassword(token: string, password: string) {
    const response = await api.post<ApiResponse<null>>('/auth/reset-password', { token, password });
    return response.data;
  },

  async getProfile() {
    const response = await api.get<ApiResponse<User>>('/auth/profile');
    return response.data;
  },
};
