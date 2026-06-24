import type { Booking } from '@/types'
import type { BookingFormData } from '@/schemas'
import api from './api'

export const bookingsApi = {
  getAll: (params?: Record<string, unknown>) =>
    api.get<Booking[]>('/bookings', { params }).then((r) => r.data),

  getById: (id: string) =>
    api.get<Booking>(`/bookings/${id}`).then((r) => r.data),

  create: (data: BookingFormData) =>
    api.post<Booking>('/bookings', data).then((r) => r.data),

  updateStatus: (id: string, status: string) =>
    api.patch<Booking>(`/bookings/${id}/status`, { status }).then((r) => r.data),

  cancel: (id: string) =>
    api.post<Booking>(`/bookings/${id}/cancel`).then((r) => r.data),
}
