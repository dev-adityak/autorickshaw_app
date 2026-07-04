import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Booking, VehicleType } from '@/types'

export type RideFlowStatus = 'idle' | 'searching' | 'driver_assigned' | 'arrived' | 'in_progress' | 'completed' | 'cancelled'

interface RideState {
  pickup: { address: string; lat: number; lng: number } | null
  dropoff: { address: string; lat: number; lng: number } | null
  status: RideFlowStatus
  selectedVehicleType: VehicleType
  activeRide: Booking | null
  estimatedFare: number
  estimatedDistance: number
  estimatedDuration: string
  driverLocation: { lat: number; lng: number } | null
  rideHistory: Booking[]
  coupons: Array<{ code: string; discount: number; description: string }>
  selectedCoupon: string | null

  setPickup: (pickup: { address: string; lat: number; lng: number } | null) => void
  setDropoff: (dropoff: { address: string; lat: number; lng: number } | null) => void
  setStatus: (status: RideFlowStatus) => void
  setSelectedVehicleType: (type: VehicleType) => void
  setActiveRide: (ride: Booking | null) => void
  setEstimatedFare: (fare: number) => void
  setEstimatedDistance: (distance: number) => void
  setEstimatedDuration: (duration: string) => void
  setDriverLocation: (loc: { lat: number; lng: number } | null) => void
  setRideHistory: (history: Booking[]) => void
  applyCoupon: (code: string | null) => void
  resetRide: () => void
}

export const useRideStore = create<RideState>()(
  persist(
    (set) => ({
      pickup: null,
      dropoff: null,
      status: 'idle',
      selectedVehicleType: 'auto',
      activeRide: null,
      estimatedFare: 0,
      estimatedDistance: 0,
      estimatedDuration: '',
      driverLocation: null,
      rideHistory: [],
      coupons: [
        { code: 'AUTO50', discount: 50, description: '₹50 off on your first auto ride' },
        { code: 'SAVEMORE', discount: 30, description: '30% off up to ₹100' },
        { code: 'FREERIDE', discount: 150, description: '100% off up to ₹150 for referrals' }
      ],
      selectedCoupon: null,

      setPickup: (pickup) => set({ pickup }),
      setDropoff: (dropoff) => set({ dropoff }),
      setStatus: (status) => set({ status }),
      setSelectedVehicleType: (selectedVehicleType) => set({ selectedVehicleType }),
      setActiveRide: (activeRide) => {
        if (activeRide) {
          let flowStatus: RideFlowStatus = 'searching'
          if (activeRide.status === 'confirmed') flowStatus = 'driver_assigned'
          else if (activeRide.status === 'in_progress') flowStatus = 'in_progress'
          else if (activeRide.status === 'completed') flowStatus = 'completed'
          else if (activeRide.status === 'cancelled') flowStatus = 'cancelled'
          set({ activeRide, status: flowStatus })
        } else {
          set({ activeRide, status: 'idle' })
        }
      },
      setEstimatedFare: (estimatedFare) => set({ estimatedFare }),
      setEstimatedDistance: (estimatedDistance) => set({ estimatedDistance }),
      setEstimatedDuration: (estimatedDuration) => set({ estimatedDuration }),
      setDriverLocation: (driverLocation) => set({ driverLocation }),
      setRideHistory: (rideHistory) => set({ rideHistory }),
      applyCoupon: (selectedCoupon) => set({ selectedCoupon }),
      resetRide: () => set({
        pickup: null,
        dropoff: null,
        status: 'idle',
        activeRide: null,
        estimatedFare: 0,
        estimatedDistance: 0,
        estimatedDuration: '',
        driverLocation: null,
        selectedCoupon: null
      })
    }),
    {
      name: 'ride-storage',
      partialize: (state) => ({
        pickup: state.pickup,
        dropoff: state.dropoff,
        status: state.status,
        selectedVehicleType: state.selectedVehicleType,
        activeRide: state.activeRide,
        selectedCoupon: state.selectedCoupon
      })
    }
  )
)
