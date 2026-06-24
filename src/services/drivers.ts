import type { Driver } from '@/types'
import api from './api'

export const driversApi = {
  getAll: (params?: Record<string, unknown>) =>
    api.get<Driver[]>('/drivers', { params }).then((r) => r.data),

  getById: (id: string) =>
    api.get<Driver>(`/drivers/${id}`).then((r) => r.data),

  updateStatus: (id: string, status: string) =>
    api.patch<Driver>(`/drivers/${id}/status`, { status }).then((r) => r.data),
}
