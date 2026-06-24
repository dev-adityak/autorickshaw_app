import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { vehiclesApi } from '@/services/vehicles'
import type { Vehicle } from '@/types'

export function useVehicles(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ['vehicles', params],
    queryFn: () => vehiclesApi.getAll(params),
  })
}

export function useVehicle(id: string) {
  return useQuery({
    queryKey: ['vehicles', id],
    queryFn: () => vehiclesApi.getById(id),
    enabled: !!id,
  })
}

export function useCreateVehicle() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<Vehicle>) => vehiclesApi.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['vehicles'] }),
  })
}

export function useDeleteVehicle() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => vehiclesApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['vehicles'] }),
  })
}
