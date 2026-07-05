import type { ApiResponse, AuthResponse, LoginCredentials, RegisterData } from '@/types'
import api from './api'

export const authApi = {
  login: (credentials: LoginCredentials) =>
    api.post<ApiResponse<AuthResponse>>('/v1/auth/login', {
      identifier: credentials.email,
      password: credentials.password
    }).then((r) => r.data.data),

  register: (data: RegisterData) =>
    api.post<ApiResponse<AuthResponse>>('/v1/auth/register', data).then((r) => r.data.data),

  refresh: (refreshToken: string) =>
    api.post<ApiResponse<AuthResponse>>('/v1/auth/refresh', { refreshToken }).then((r) => r.data.data),

  logout: (refreshToken: string) =>
    api.post<ApiResponse<void>>('/v1/auth/logout', { refreshToken }).then((r) => r.data),

  forgotPassword: (email: string) =>
    api.post<ApiResponse<void>>('/v1/auth/forgot-password', { email }).then((r) => r.data),

  resetPassword: (data: Record<string, string>) =>
    api.post<ApiResponse<void>>('/v1/auth/reset-password', data).then((r) => r.data),

  verifyEmail: (token: string) =>
    api.get<ApiResponse<string>>(`/v1/auth/verify?token=${token}`).then((r) => r.data),

  resendVerification: (email: string) =>
    api.post<ApiResponse<void>>('/v1/auth/resend-verification', { email }).then((r) => r.data),

  changePassword: (data: Record<string, string>) =>
    api.post<ApiResponse<void>>('/v1/auth/change-password', data).then((r) => r.data),
}
