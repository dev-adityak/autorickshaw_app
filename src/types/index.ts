export type UserRole = 'passenger' | 'driver' | 'admin'

export type BookingStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'

export type VehicleType = 'auto' | 'mini' | 'sedan' | 'suv'

export type VehicleStatus = 'available' | 'booked' | 'maintenance' | 'offline'

export type DriverStatus = 'online' | 'offline' | 'on_trip'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: UserRole
  avatar?: string
  createdAt: string
}

export interface Vehicle {
  id: string
  registrationNumber: string
  type: VehicleType
  capacity: number
  status: VehicleStatus
  driverId?: string
  model: string
  color: string
  createdAt: string
}

export interface Driver {
  id: string
  userId: string
  user?: User
  licenseNumber: string
  vehicleId?: string
  vehicle?: Vehicle
  status: DriverStatus
  rating: number
  totalRides: number
  location?: { lat: number; lng: number }
  createdAt: string
}

export interface Booking {
  id: string
  passengerId: string
  passenger?: User
  driverId?: string
  driver?: Driver
  pickupLocation: { address: string; lat: number; lng: number }
  dropoffLocation: { address: string; lat: number; lng: number }
  status: BookingStatus
  fare: number
  distance: number
  vehicleType: VehicleType
  scheduledAt?: string
  startedAt?: string
  completedAt?: string
  createdAt: string
}

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  username: string
  name: string
  email: string
  phone: string
  password: string
  role: UserRole
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}
