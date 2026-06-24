import { useQuery } from '@tanstack/react-query'
import { driversApi } from '@/services/drivers'

export function useDrivers(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ['drivers', params],
    queryFn: () => driversApi.getAll(params),
  })
}

export function useDriver(id: string) {
  return useQuery({
    queryKey: ['drivers', id],
    queryFn: () => driversApi.getById(id),
    enabled: !!id,
  })
}
