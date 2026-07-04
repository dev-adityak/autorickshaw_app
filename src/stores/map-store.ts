import { create } from 'zustand'

export interface MapCoords {
  lat: number
  lng: number
}

interface MapState {
  center: MapCoords
  zoom: number
  pickupCoords: MapCoords | null
  dropoffCoords: MapCoords | null
  pickupAddress: string
  dropoffAddress: string
  driverCoords: MapCoords | null
  routePolyline: MapCoords[]
  etaText: string
  distanceText: string
  etaSeconds: number
  distanceMeters: number

  setCenter: (coords: MapCoords) => void
  setZoom: (zoom: number) => void
  setPickup: (coords: MapCoords | null, address: string) => void
  setDropoff: (coords: MapCoords | null, address: string) => void
  setDriverCoords: (coords: MapCoords | null) => void
  setRoutePolyline: (polyline: MapCoords[]) => void
  setEtaAndDistance: (etaText: string, distanceText: string, etaSeconds: number, distanceMeters: number) => void
  resetMapStore: () => void
}

const DEFAULT_CENTER = { lat: 12.9716, lng: 77.5946 } // Bangalore by default

export const useMapStore = create<MapState>()((set) => ({
  center: DEFAULT_CENTER,
  zoom: 13,
  pickupCoords: null,
  dropoffCoords: null,
  pickupAddress: '',
  dropoffAddress: '',
  driverCoords: null,
  routePolyline: [],
  etaText: '',
  distanceText: '',
  etaSeconds: 0,
  distanceMeters: 0,

  setCenter: (center) => set({ center }),
  setZoom: (zoom) => set({ zoom }),
  setPickup: (pickupCoords, pickupAddress) => set({ pickupCoords, pickupAddress }),
  setDropoff: (dropoffCoords, dropoffAddress) => set({ dropoffCoords, dropoffAddress }),
  setDriverCoords: (driverCoords) => set({ driverCoords }),
  setRoutePolyline: (routePolyline) => set({ routePolyline }),
  setEtaAndDistance: (etaText, distanceText, etaSeconds, distanceMeters) =>
    set({ etaText, distanceText, etaSeconds, distanceMeters }),
  resetMapStore: () => set({
    center: DEFAULT_CENTER,
    zoom: 13,
    pickupCoords: null,
    dropoffCoords: null,
    pickupAddress: '',
    dropoffAddress: '',
    driverCoords: null,
    routePolyline: [],
    etaText: '',
    distanceText: '',
    etaSeconds: 0,
    distanceMeters: 0,
  })
}))
