import type { ApiResponse, Driver, Vehicle } from '@/types'
import api from './api'

export interface AdminRejectDto {
  reason: string
}

export const adminApi = {
  // DRIVER OPERATIONS
  getAllDrivers: () =>
    api.get<ApiResponse<Driver[]>>('/v1/admin/drivers').then((r) => r.data.data),

  getDriver: (publicId: string) =>
    api.get<ApiResponse<Driver>>(`/v1/admin/drivers/${publicId}`).then((r) => r.data.data),

  approveDriver: (publicId: string) =>
    api.post<ApiResponse<void>>(`/v1/admin/drivers/${publicId}/approve`).then((r) => r.data),

  rejectDriver: (publicId: string, reason: string) =>
    api.post<ApiResponse<void>>(`/v1/admin/drivers/${publicId}/reject`, { reason }).then((r) => r.data),

  // VEHICLE OPERATIONS
  getAllVehicles: () =>
    api.get<ApiResponse<Vehicle[]>>('/v1/admin/vehicles').then((r) => r.data.data),

  getVehicle: (vehicleId: string) =>
    api.get<ApiResponse<Vehicle>>(`/v1/admin/vehicles/${vehicleId}`).then((r) => r.data.data),

  verifyVehicle: (vehicleId: string) =>
    api.post<ApiResponse<void>>(`/v1/admin/vehicles/${vehicleId}/verify`).then((r) => r.data),

  rejectVehicle: (vehicleId: string, reason: string) =>
    api.post<ApiResponse<void>>(`/v1/admin/vehicles/${vehicleId}/reject`, { reason }).then((r) => r.data),

  approveDocument: (vehicleId: string, docPublicId: string) =>
    api.post<ApiResponse<void>>(`/v1/admin/vehicles/${vehicleId}/documents/${docPublicId}/approve`).then((r) => r.data),

  rejectDocument: (vehicleId: string, docPublicId: string, reason: string) =>
    api.post<ApiResponse<void>>(`/v1/admin/vehicles/${vehicleId}/documents/${docPublicId}/reject`, { reason }).then((r) => r.data),
}
