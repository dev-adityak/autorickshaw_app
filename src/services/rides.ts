import type { ApiResponse, Booking, VehicleType } from '@/types'
import api from './api'

export interface RequestRideDto {
  pickupAddress: string
  pickupLatitude: number
  pickupLongitude: number
  dropoffAddress: string
  dropoffLatitude: number
  dropoffLongitude: number
  vehicleType: VehicleType
  scheduledAt?: string
}

export interface CancelRideDto {
  reason: string
}

export const ridesApi = {
  // USER (Passenger) RIDE ENDPOINTS
  requestRide: (dto: RequestRideDto) =>
    api.post<ApiResponse<Booking>>('/v1/rides', {
      pickupLatitude: dto.pickupLatitude,
      pickupLongitude: dto.pickupLongitude,
      pickupAddress: dto.pickupAddress,
      dropLatitude: dto.dropoffLatitude,
      dropLongitude: dto.dropoffLongitude,
      dropAddress: dto.dropoffAddress,
      passengerCount: 1
    }).then((r) => r.data.data),

  getRide: (publicId: string) =>
    api.get<ApiResponse<Booking>>(`/v1/rides/${publicId}`).then((r) => r.data.data),

  getMyRides: () =>
    api.get<ApiResponse<Booking[]>>('/v1/rides/me').then((r) => r.data.data),

  getActiveRide: () =>
    api.get<ApiResponse<Booking>>('/v1/rides/active').then((r) => r.data.data),

  cancelRide: (publicId: string, dto?: CancelRideDto) =>
    api.post<ApiResponse<Booking>>(`/v1/rides/${publicId}/cancel`, dto).then((r) => r.data.data),

  // DRIVER RIDE ENDPOINTS
  getAvailableRides: () =>
    api.get<ApiResponse<Booking[]>>('/v1/driver/rides/available').then((r) => r.data.data),

  getDriverRides: () =>
    api.get<ApiResponse<Booking[]>>('/v1/driver/rides/me').then((r) => r.data.data),

  acceptRide: (publicId: string) =>
    api.post<ApiResponse<Booking>>(`/v1/driver/rides/${publicId}/accept`).then((r) => r.data.data),

  rejectRide: (publicId: string) =>
    api.post<ApiResponse<Booking>>(`/v1/driver/rides/${publicId}/reject`).then((r) => r.data.data),

  arriveAtPickup: (publicId: string) =>
    api.post<ApiResponse<Booking>>(`/v1/driver/rides/${publicId}/arrive`).then((r) => r.data.data),

  startRide: (publicId: string) =>
    api.post<ApiResponse<Booking>>(`/v1/driver/rides/${publicId}/start`).then((r) => r.data.data),

  completeRide: (publicId: string) =>
    api.post<ApiResponse<Booking>>(`/v1/driver/rides/${publicId}/complete`).then((r) => r.data.data),
}
