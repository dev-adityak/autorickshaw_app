import type { ApiResponse, Driver, Vehicle } from '@/types'
import api from './api'

export interface DriverApplyRequestDto {
  licenseNumber: string
  vehicleModel: string
  vehicleRegistrationNumber: string
  vehicleColor: string
  vehicleType: string
}

export interface AddVehicleRequestDto {
  registrationNumber: string
  type: string
  capacity: number
  model: string
  color: string
}

export interface DriverGoOnlineRequestDto {
  vehicleId: string
}

// Utility to translate frontend vehicle types to backend VehicleType enum constants
const mapVehicleType = (type: string): string => {
  const t = type.toLowerCase()
  if (t === 'auto' || t === 'mini') return 'AUTORICKSHAW'
  if (t === 'bike') return 'BIKE'
  return 'CAR'
}

export const driversApi = {
  apply: (dto: DriverApplyRequestDto) =>
    api.post<ApiResponse<Driver>>('/v1/drivers/apply', {
      licenseNumber: dto.licenseNumber,
      vehicleNumber: dto.vehicleRegistrationNumber,
      vehicleType: mapVehicleType(dto.vehicleType),
      model: dto.vehicleModel,
      color: dto.vehicleColor
    }).then((r) => r.data.data),

  uploadDocuments: (license: File, vehicle: File) => {
    const formData = new FormData()
    formData.append('license', license)
    formData.append('vehicle', vehicle)
    return api.post<ApiResponse<void>>('/v1/drivers/documents', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }).then((r) => r.data)
  },

  getProfile: () =>
    api.get<ApiResponse<Driver>>('/v1/drivers/me').then((r) => r.data.data),

  getMyVehicles: () =>
    api.get<ApiResponse<Vehicle[]>>('/v1/drivers/vehicles').then((r) => r.data.data),

  addVehicle: (dto: AddVehicleRequestDto) =>
    api.post<ApiResponse<Vehicle>>('/v1/drivers/vehicles/add', {
      vehicleNumber: dto.registrationNumber,
      vehicleType: mapVehicleType(dto.type),
      model: dto.model,
      color: dto.color,
      capacity: dto.capacity
    }).then((r) => r.data.data),

  getVehicle: (vehicleId: string) =>
    api.get<ApiResponse<Vehicle>>(`/v1/drivers/vehicles/${vehicleId}`).then((r) => r.data.data),

  updateVehicle: (vehicleId: string, dto: Partial<AddVehicleRequestDto>) =>
    api.put<ApiResponse<Vehicle>>(`/v1/drivers/vehicles/${vehicleId}`, {
      vehicleType: dto.type ? mapVehicleType(dto.type) : undefined,
      model: dto.model,
      color: dto.color,
      capacity: dto.capacity
    }).then((r) => r.data.data),

  deleteVehicle: (vehicleId: string) =>
    api.delete<ApiResponse<void>>(`/v1/drivers/vehicles/${vehicleId}`).then((r) => r.data),

  goOnline: (vehicleId: string) =>
    api.post<ApiResponse<void>>('/v1/drivers/online', { vehicleId }).then((r) => r.data),

  goOffline: () =>
    api.post<ApiResponse<void>>('/v1/drivers/offline').then((r) => r.data),
}
