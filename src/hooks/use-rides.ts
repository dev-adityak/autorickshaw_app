import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ridesApi, type RequestRideDto, type CancelRideDto } from '@/services/rides'
import { useRideStore } from '@/stores/ride-store'
import { toast } from 'sonner'

export function useActiveRide() {
  const setActiveRide = useRideStore((s) => s.setActiveRide)

  return useQuery({
    queryKey: ['active-ride'],
    queryFn: () =>
      ridesApi.getActiveRide().then((data) => {
        setActiveRide(data)
        return data
      }),
    refetchInterval: (query) => {
      // If there's an active ride and it's not completed/cancelled, poll every 5s for updates
      const ride = query.state.data
      if (ride && ride.status !== 'completed' && ride.status !== 'cancelled') {
        return 5000
      }
      return false
    }
  })
}

export function useUserRides() {
  return useQuery({
    queryKey: ['user-rides'],
    queryFn: ridesApi.getMyRides
  })
}

export function useRequestRide() {
  const queryClient = useQueryClient()
  const setActiveRide = useRideStore((s) => s.setActiveRide)

  return useMutation({
    mutationFn: (dto: RequestRideDto) => ridesApi.requestRide(dto),
    onSuccess: (data) => {
      setActiveRide(data)
      queryClient.invalidateQueries({ queryKey: ['active-ride'] })
      queryClient.invalidateQueries({ queryKey: ['user-rides'] })
      toast.success('Searching for drivers...')
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Failed to request ride.'
      toast.error(msg)
    }
  })
}

export function useCancelRide() {
  const queryClient = useQueryClient()
  const resetRide = useRideStore((s) => s.resetRide)

  return useMutation({
    mutationFn: ({ publicId, dto }: { publicId: string; dto?: CancelRideDto }) =>
      ridesApi.cancelRide(publicId, dto),
    onSuccess: () => {
      resetRide()
      queryClient.invalidateQueries({ queryKey: ['active-ride'] })
      queryClient.invalidateQueries({ queryKey: ['user-rides'] })
      toast.info('Ride cancelled successfully.')
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Failed to cancel ride.'
      toast.error(msg)
    }
  })
}

// DRIVER SIDE MUTATIONS
export function useAvailableRides(enabled: boolean) {
  return useQuery({
    queryKey: ['available-rides'],
    queryFn: ridesApi.getAvailableRides,
    enabled,
    refetchInterval: enabled ? 5000 : false
  })
}

export function useDriverRides() {
  return useQuery({
    queryKey: ['driver-rides'],
    queryFn: ridesApi.getDriverRides
  })
}

export function useAcceptRide() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (publicId: string) => ridesApi.acceptRide(publicId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['available-rides'] })
      queryClient.invalidateQueries({ queryKey: ['driver-rides'] })
      toast.success('Ride accepted! Heading to pickup.')
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Failed to accept ride.'
      toast.error(msg)
    }
  })
}

export function useArriveAtPickup() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (publicId: string) => ridesApi.arriveAtPickup(publicId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['driver-rides'] })
      toast.success('Arrived at pickup! Waiting for passenger.')
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Failed update arrival.')
    }
  })
}

export function useStartRide() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (publicId: string) => ridesApi.startRide(publicId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['driver-rides'] })
      toast.success('Trip started!')
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Failed to start trip.')
    }
  })
}

export function useCompleteRide() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (publicId: string) => ridesApi.completeRide(publicId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['driver-rides'] })
      toast.success('Trip completed!')
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Failed to complete trip.')
    }
  })
}
