import type { AuthResponse, LoginCredentials, RegisterData } from '@/types'
import api from './api'

export const authApi = {
  login: (credentials: LoginCredentials) =>
    api.post<AuthResponse>('/auth/login', credentials).then((r) => r.data),

  register: (data: RegisterData) =>
    api.post<AuthResponse>('/auth/register', data).then((r) => r.data),

  getProfile: () =>
    api.get<{ user: import('@/types').User }>('/auth/profile').then((r) => r.data),

  updateProfile: (data: Partial<import('@/types').User>) =>
    api.put<{ user: import('@/types').User }>('/auth/profile', data).then((r) => r.data),
}
