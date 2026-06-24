import { useJsApiLoader } from '@react-google-maps/api'
import { useRef, useEffect, useState } from 'react'

interface GoogleMapProps {
  center: { lat: number; lng: number }
  zoom?: number
  markers?: Array<{ lat: number; lng: number; label?: string }>
  className?: string
  onMapClick?: (lat: number, lng: number) => void
}

const containerStyle = { width: '100%', height: '100%' }
const libraries: ('places' | 'drawing' | 'geometry')[] = ['places']

export function GoogleMap({ center, zoom = 14, markers = [], className, onMapClick }: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<google.maps.Map | null>(null)
  const [markersObjs, setMarkersObjs] = useState<google.maps.Marker[]>([])

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
    libraries,
  })

  useEffect(() => {
    if (!isLoaded || !mapRef.current) return

    const newMap = new google.maps.Map(mapRef.current, {
      center,
      zoom,
      styles: [
        { featureType: 'poi', stylers: [{ visibility: 'off' }] },
        { featureType: 'transit', stylers: [{ visibility: 'off' }] },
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
  }, [isLoaded, center, zoom, onMapClick])

  useEffect(() => {
    if (!map) return

    markersObjs.forEach((m) => m.setMap(null))

    const newMarkers = markers.map((marker) => {
      const m = new google.maps.Marker({
        position: { lat: marker.lat, lng: marker.lng },
        map,
        title: marker.label,
      })
      return m
    })

    setMarkersObjs(newMarkers)

    if (markers.length > 0) {
      const bounds = new google.maps.LatLngBounds()
      markers.forEach((m) => bounds.extend({ lat: m.lat, lng: m.lng }))
      map.fitBounds(bounds)
    }

    return () => {
      newMarkers.forEach((m) => m.setMap(null))
    }
  }, [map, markers])

  if (!isLoaded) {
    return (
      <div className={`flex items-center justify-center bg-muted ${className}`}>
        <p className="text-muted-foreground">Loading map...</p>
      </div>
    )
  }

  return <div ref={mapRef} className={className} style={containerStyle} />
}
