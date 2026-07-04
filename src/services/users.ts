import type { ApiResponse, User } from '@/types'
import api from './api'

export interface UpdateProfileRequestDto {
  name: string
  email: string
  phone: string
  avatar?: string
}

export const usersApi = {
  getProfile: () =>
    api.get<ApiResponse<User>>('/v1/users/me').then((r) => r.data.data),

  updateProfile: (dto: UpdateProfileRequestDto) =>
    api.put<ApiResponse<User>>('/v1/users/profile', dto).then((r) => r.data.data),
}
