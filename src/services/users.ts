import type { ApiResponse, User } from '@/types'
import api from './api'

export interface UpdateProfileRequestDto {
  name: string
  email: string
  phone: string
  avatar?: string
}

// Translate Spring Boot DTO fields (publicId, USER/DRIVER role casing) to React frontend User fields
const mapBackendUserToFrontendUser = (backendUser: any): User => {
  if (!backendUser) return null as any
  const role = backendUser.role?.toLowerCase() === 'user' ? 'passenger' : backendUser.role?.toLowerCase() || 'passenger'
  return {
    id: backendUser.publicId || backendUser.id,
    name: backendUser.name,
    email: backendUser.email,
    phone: backendUser.phone,
    role: role,
    createdAt: backendUser.createdAt
  } as User
}

export const usersApi = {
  getProfile: () =>
    api.get<ApiResponse<any>>('/v1/users/me').then((r) => mapBackendUserToFrontendUser(r.data.data)),

  updateProfile: (dto: UpdateProfileRequestDto) =>
    api.put<ApiResponse<any>>('/v1/users/profile', dto).then((r) => mapBackendUserToFrontendUser(r.data.data)),
}
