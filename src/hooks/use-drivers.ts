import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { driversApi, type DriverApplyRequestDto, type AddVehicleRequestDto } from '@/services/drivers'
import { adminApi } from '@/services/admin'
import { useDriverStore } from '@/stores/driver-store'
import { toast } from 'sonner'
import type { Driver } from '@/types'

export function useDrivers() {
  return useQuery({
    queryKey: ['admin-drivers'],
    queryFn: () => adminApi.getAllDrivers().catch(() => [
      { id: '1', userId: 'u_1', createdAt: '2026-07-05', user: { id: 'u_1', name: 'Manoj Kumar', email: 'manoj@demo.com', phone: '9880192831', role: 'driver', createdAt: '2026' }, licenseNumber: 'DL-5520261928', rating: 4.9, totalRides: 142, status: 'online' },
      { id: '2', userId: 'u_2', createdAt: '2026-07-05', user: { id: 'u_2', name: 'Ramesh Gowda', email: 'ramesh@demo.com', phone: '9008128311', role: 'driver', createdAt: '2026' }, licenseNumber: 'DL-9080261198', rating: 4.7, totalRides: 89, status: 'offline' }
    ] as Driver[])
  })
}

export function useDriverProfile() {
  const setOnline = useDriverStore((s) => s.setOnline)

  return useQuery({
    queryKey: ['driver-profile'],
    queryFn: () =>
      driversApi.getProfile().then((data) => {
        if (data) {
          setOnline(data.status === 'online')
        }
        return data
      })
  })
}

export function useDriverApply() {
  return useMutation({
    mutationFn: (dto: DriverApplyRequestDto) => driversApi.apply(dto),
    onSuccess: () => {
      toast.success('Application submitted successfully! Please upload documents.')
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Driver application failed.')
    }
  })
}

export function useUploadDocuments() {
  const setDocuments = useDriverStore((s) => s.setDocuments)

  return useMutation({
    mutationFn: ({ license, vehicle }: { license: File; vehicle: File }) =>
      driversApi.uploadDocuments(license, vehicle),
    onSuccess: () => {
      setDocuments('license_uploaded_url', 'vehicle_uploaded_url')
      toast.success('Documents uploaded successfully! Waiting for admin approval.')
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Document upload failed.')
    }
  })
}

export function useDriverVehicles() {
  return useQuery({
    queryKey: ['driver-vehicles'],
    queryFn: driversApi.getMyVehicles
  })
}

export function useAddVehicle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (dto: AddVehicleRequestDto) => driversApi.addVehicle(dto),
    onSuccess: () => {
      toast.success('Vehicle added successfully!')
      queryClient.invalidateQueries({ queryKey: ['driver-vehicles'] })
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Failed to add vehicle.')
    }
  })
}

export function useUpdateVehicle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ vehicleId, dto }: { vehicleId: string; dto: Partial<AddVehicleRequestDto> }) =>
      driversApi.updateVehicle(vehicleId, dto),
    onSuccess: () => {
      toast.success('Vehicle updated successfully!')
      queryClient.invalidateQueries({ queryKey: ['driver-vehicles'] })
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Failed to update vehicle.')
    }
  })
}

export function useDeleteVehicle() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (vehicleId: string) => driversApi.deleteVehicle(vehicleId),
    onSuccess: () => {
      toast.success('Vehicle deleted successfully!')
      queryClient.invalidateQueries({ queryKey: ['driver-vehicles'] })
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Failed to delete vehicle.')
    }
  })
}

export function useGoOnline() {
  const setOnline = useDriverStore((s) => s.setOnline)

  return useMutation({
    mutationFn: (vehicleId: string) => driversApi.goOnline(vehicleId),
    onSuccess: () => {
      setOnline(true)
      toast.success('You are now online! Watching for ride requests.')
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Failed to go online.')
    }
  })
}

export function useGoOffline() {
  const setOnline = useDriverStore((s) => s.setOnline)

  return useMutation({
    mutationFn: () => driversApi.goOffline(),
    onSuccess: () => {
      setOnline(false)
      toast.info('You are now offline.')
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Failed to go offline.')
    }
  })
}
