import type { Vehicle } from '@/types'
import api from './api'

export const vehiclesApi = {
  getAll: (params?: Record<string, unknown>) =>
    api.get<Vehicle[]>('/vehicles', { params }).then((r) => r.data),

  getById: (id: string) =>
    api.get<Vehicle>(`/vehicles/${id}`).then((r) => r.data),

  create: (data: Partial<Vehicle>) =>
    api.post<Vehicle>('/vehicles', data).then((r) => r.data),

  update: (id: string, data: Partial<Vehicle>) =>
    api.put<Vehicle>(`/vehicles/${id}`, data).then((r) => r.data),

  delete: (id: string) =>
    api.delete(`/vehicles/${id}`),
}
