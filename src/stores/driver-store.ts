import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Booking, DriverStatus, Vehicle } from '@/types'

interface DriverState {
  isOnline: boolean
  status: DriverStatus
  activeVehicle: Vehicle | null
  incomingRequests: Booking[]
  earningsToday: number
  totalEarnings: number
  totalRidesToday: number
  onlineHoursToday: number
  licenseUrl: string | null
  vehicleDocUrl: string | null
  ratings: Array<{ id: string; rating: number; comment: string; passengerName: string; date: string }>

  setOnline: (online: boolean) => void
  setStatus: (status: DriverStatus) => void
  setActiveVehicle: (vehicle: Vehicle | null) => void
  setIncomingRequests: (requests: Booking[]) => void
  addIncomingRequest: (request: Booking) => void
  removeIncomingRequest: (id: string) => void
  setEarnings: (today: number, total: number) => void
  addRideCompletion: (fare: number) => void
  setDocuments: (license: string | null, vehicleDoc: string | null) => void
  setRatings: (ratings: DriverState['ratings']) => void
  resetDriver: () => void
}

export const useDriverStore = create<DriverState>()(
  persist(
    (set) => ({
      isOnline: false,
      status: 'offline',
      activeVehicle: null,
      incomingRequests: [],
      earningsToday: 0,
      totalEarnings: 0,
      totalRidesToday: 0,
      onlineHoursToday: 0,
      licenseUrl: null,
      vehicleDocUrl: null,
      ratings: [],

      setOnline: (isOnline) => set({ isOnline, status: isOnline ? 'online' : 'offline' }),
      setStatus: (status) => set({ status }),
      setActiveVehicle: (activeVehicle) => set({ activeVehicle }),
      setIncomingRequests: (incomingRequests) => set({ incomingRequests }),
      addIncomingRequest: (request) => set((state) => {
        // avoid duplicate requests
        if (state.incomingRequests.find((r) => r.id === request.id)) return state
        return { incomingRequests: [request, ...state.incomingRequests] }
      }),
      removeIncomingRequest: (id) => set((state) => ({
        incomingRequests: state.incomingRequests.filter((r) => r.id !== id)
      })),
      setEarnings: (earningsToday, totalEarnings) => set({ earningsToday, totalEarnings }),
      addRideCompletion: (fare) => set((state) => ({
        earningsToday: state.earningsToday + fare * 0.8, // assume 80% payout
        totalEarnings: state.totalEarnings + fare * 0.8,
        totalRidesToday: state.totalRidesToday + 1
      })),
      setDocuments: (licenseUrl, vehicleDocUrl) => set({ licenseUrl, vehicleDocUrl }),
      setRatings: (ratings) => set({ ratings }),
      resetDriver: () => set({
        isOnline: false,
        status: 'offline',
        activeVehicle: null,
        incomingRequests: [],
        earningsToday: 0,
        totalEarnings: 0,
        totalRidesToday: 0,
        onlineHoursToday: 0,
        licenseUrl: null,
        vehicleDocUrl: null,
        ratings: []
      })
    }),
    {
      name: 'driver-storage',
      partialize: (state) => ({
        isOnline: state.isOnline,
        status: state.status,
        activeVehicle: state.activeVehicle,
        licenseUrl: state.licenseUrl,
        vehicleDocUrl: state.vehicleDocUrl,
        earningsToday: state.earningsToday,
        totalEarnings: state.totalEarnings,
        totalRidesToday: state.totalRidesToday
      })
    }
  )
)
