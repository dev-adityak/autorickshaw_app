import { useJsApiLoader } from '@react-google-maps/api'
import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Navigation, Compass } from 'lucide-react'

interface GoogleMapProps {
  center: { lat: number; lng: number }
  zoom?: number
  pickupCoords?: { lat: number; lng: number } | null
  dropoffCoords?: { lat: number; lng: number } | null
  driverCoords?: { lat: number; lng: number } | null
  routePolyline?: Array<{ lat: number; lng: number }>
  className?: string
  onMapClick?: (lat: number, lng: number) => void
}

const containerStyle = { width: '100%', height: '100%', borderRadius: 'inherit' }
const libraries: ('places' | 'drawing' | 'geometry')[] = ['places']

export function GoogleMap({
  center,
  zoom = 14,
  pickupCoords,
  dropoffCoords,
  driverCoords,
  routePolyline = [],
  className,
  onMapClick,
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<google.maps.Map | null>(null)
  
  // Custom marker references
  const pickupMarkerRef = useRef<google.maps.Marker | null>(null)
  const dropoffMarkerRef = useRef<google.maps.Marker | null>(null)
  const driverMarkerRef = useRef<google.maps.Marker | null>(null)
  const polylineRef = useRef<google.maps.Polyline | null>(null)

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  const isMockKey = !apiKey || apiKey === 'your_key'

  // Load Google Maps API (only if it's not a mock key)
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: isMockKey ? '' : apiKey,
    libraries,
  })

  // 1. Setup real Google Maps if loaded
  useEffect(() => {
    if (!isLoaded || isMockKey || !mapRef.current) return

    const newMap = new google.maps.Map(mapRef.current, {
      center,
      zoom,
      disableDefaultUI: true,
      zoomControl: true,
      styles: [
        {
          featureType: 'all',
          elementType: 'geometry',
          stylers: [{ color: '#f5f5f5' }],
        },
        {
          featureType: 'all',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#616161' }],
        },
        {
          featureType: 'poi',
          stylers: [{ visibility: 'off' }],
        },
        {
          featureType: 'road',
          elementType: 'geometry',
          stylers: [{ color: '#ffffff' }],
        },
        {
          featureType: 'road.arterial',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#757575' }],
        },
        {
          featureType: 'water',
          elementType: 'geometry',
          stylers: [{ color: '#c9c9c9' }],
        },
        {
          featureType: 'water',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#9e9e9e' }],
        },
      ],
    })

    if (onMapClick) {
      newMap.addListener('click', (e: google.maps.MapMouseEvent) => {
        if (e.latLng) {
          onMapClick(e.latLng.lat(), e.latLng.lng())
        }
      })
    }

    setMap(newMap)

    return () => {
      newMap.unbindAll()
    }
  }, [isLoaded, isMockKey])

  // 2. Real Google Map Marker Syncs
  useEffect(() => {
    if (!map) return

    // Draw / Move Pickup Marker
    if (pickupCoords) {
      if (pickupMarkerRef.current) {
        pickupMarkerRef.current.setPosition(pickupCoords)
      } else {
        pickupMarkerRef.current = new google.maps.Marker({
          position: pickupCoords,
          map,
          title: 'Pickup Location',
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: '#10b981',
            fillOpacity: 1,
            strokeWeight: 2,
            strokeColor: '#ffffff',
          },
        })
      }
    } else if (pickupMarkerRef.current) {
      pickupMarkerRef.current.setMap(null)
      pickupMarkerRef.current = null
    }

    // Draw / Move Dropoff Marker
    if (dropoffCoords) {
      if (dropoffMarkerRef.current) {
        dropoffMarkerRef.current.setPosition(dropoffCoords)
      } else {
        dropoffMarkerRef.current = new google.maps.Marker({
          position: dropoffCoords,
          map,
          title: 'Dropoff Location',
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: '#1e293b',
            fillOpacity: 1,
            strokeWeight: 2,
            strokeColor: '#ffffff',
          },
        })
      }
    } else if (dropoffMarkerRef.current) {
      dropoffMarkerRef.current.setMap(null)
      dropoffMarkerRef.current = null
    }

    // Draw / Move Driver Marker
    if (driverCoords) {
      if (driverMarkerRef.current) {
        driverMarkerRef.current.setPosition(driverCoords)
      } else {
        driverMarkerRef.current = new google.maps.Marker({
          position: driverCoords,
          map,
          title: 'Driver Location',
          icon: {
            path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
            scale: 6,
            fillColor: '#059669',
            fillOpacity: 1,
            strokeWeight: 2,
            strokeColor: '#ffffff',
          },
        })
      }
    } else if (driverMarkerRef.current) {
      driverMarkerRef.current.setMap(null)
      driverMarkerRef.current = null
    }

    // Draw Polyline Route
    if (routePolyline && routePolyline.length > 0) {
      if (polylineRef.current) {
        polylineRef.current.setPath(routePolyline)
      } else {
        polylineRef.current = new google.maps.Polyline({
          path: routePolyline,
          geodesic: true,
          strokeColor: '#10b981',
          strokeOpacity: 0.8,
          strokeWeight: 4,
          map,
        })
      }
    } else if (polylineRef.current) {
      polylineRef.current.setMap(null)
      polylineRef.current = null
    }

    // Auto-fit Bounds
    if (pickupCoords || dropoffCoords) {
      const bounds = new google.maps.LatLngBounds()
      if (pickupCoords) bounds.extend(pickupCoords)
      if (dropoffCoords) bounds.extend(dropoffCoords)
      if (driverCoords) bounds.extend(driverCoords)
      map.fitBounds(bounds)
    } else {
      map.setCenter(center)
      map.setZoom(zoom)
    }
  }, [map, pickupCoords, dropoffCoords, driverCoords, routePolyline, center, zoom])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      pickupMarkerRef.current?.setMap(null)
      dropoffMarkerRef.current?.setMap(null)
      driverMarkerRef.current?.setMap(null)
      polylineRef.current?.setMap(null)
    }
  }, [])

  // 3. Render FALLBACK MOCK MAP if Google Map is unavailable / not loaded
  if (isMockKey || loadError || !isLoaded) {
    return (
      <div className={`relative bg-slate-900 overflow-hidden flex items-center justify-center border border-slate-800 ${className}`}>
        
        {/* Animated Vector Map Drawing */}
        <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 800 600" fill="none">
          {/* Roads */}
          <path d="M 0,100 L 800,100" stroke="#475569" strokeWidth="12" />
          <path d="M 0,300 L 800,300" stroke="#475569" strokeWidth="16" />
          <path d="M 0,500 L 800,500" stroke="#475569" strokeWidth="12" />
          
          <path d="M 150,0 L 150,600" stroke="#475569" strokeWidth="14" />
          <path d="M 400,0 L 400,600" stroke="#475569" strokeWidth="18" />
          <path d="M 650,0 L 650,600" stroke="#475569" strokeWidth="14" />

          {/* Water Bodies */}
          <rect x="50" y="380" width="80" height="90" rx="15" fill="#1e293b" stroke="#334155" />
          
          {/* Blocks */}
          <rect x="20" y="20" width="100" height="60" rx="8" fill="#1e293b" />
          <rect x="180" y="20" width="200" height="60" rx="8" fill="#1e293b" />
          <rect x="430" y="20" width="200" height="60" rx="8" fill="#1e293b" />
          
          <rect x="180" y="130" width="200" height="140" rx="12" fill="#1e293b" />
          <rect x="430" y="130" width="200" height="140" rx="12" fill="#1e293b" />
          
          <rect x="180" y="330" width="200" height="140" rx="12" fill="#1e293b" />
          <rect x="430" y="330" width="200" height="140" rx="12" fill="#1e293b" />

          {/* Animated path line if pickup and dropoff coordinates exist */}
          {pickupCoords && dropoffCoords && (
            <motion.path
              d="M 150,300 L 400,300 L 400,500 L 650,500"
              stroke="#10b981"
              strokeWidth="5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />
          )}
        </svg>

        {/* Dynamic Mock Pins */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Static Center Point */}
          {!pickupCoords && !dropoffCoords && (
            <div className="absolute top-[300px] left-[400px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <Compass className="w-10 h-10 text-emerald-500 animate-spin [animation-duration:10s]" />
              <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">GPS Active</span>
            </div>
          )}

          {/* Pickup Marker */}
          {pickupCoords && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-[300px] left-[150px] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
            >
              <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center border-2 border-white shadow-lg text-white">
                <MapPin className="w-4.5 h-4.5" />
              </div>
              <span className="bg-emerald-600 text-[9px] font-extrabold text-white px-2 py-0.5 rounded-md mt-1 border border-emerald-400 shadow-sm uppercase">Pickup</span>
            </motion.div>
          )}

          {/* Dropoff Marker */}
          {dropoffCoords && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-[500px] left-[650px] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
            >
              <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center border-2 border-white shadow-lg text-white">
                <MapPin className="w-4.5 h-4.5" />
              </div>
              <span className="bg-slate-700 text-[9px] font-extrabold text-white px-2 py-0.5 rounded-md mt-1 border border-slate-500 shadow-sm uppercase">Dropoff</span>
            </motion.div>
          )}

          {/* Driver Marker */}
          {driverCoords && (
            <motion.div
              animate={{ 
                top: [300, 300, 500, 500],
                left: [150, 400, 400, 600]
              }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              className="absolute z-20 flex flex-col items-center"
            >
              <div className="h-7 w-7 rounded-xl bg-emerald-600 flex items-center justify-center border-2 border-white shadow-lg text-white animate-pulse">
                <Navigation className="w-4.5 h-4.5 rotate-90" />
              </div>
              <span className="bg-emerald-700 text-[8px] font-bold text-white px-1.5 py-0.5 rounded-md mt-0.5 border border-emerald-500 uppercase">Auto Partner</span>
            </motion.div>
          )}
        </div>

        {/* Small Watermark Overlay */}
        <div className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur border border-slate-800 rounded-lg px-2.5 py-1 text-[9px] text-slate-400 font-semibold uppercase tracking-wider">
          Mock Simulation Active
        </div>
      </div>
    )
  }

  return <div ref={mapRef} className={className} style={containerStyle} />
}
