import { Input } from '@/components/ui/input'
import { useJsApiLoader } from '@react-google-maps/api'
import { useRef, useEffect, forwardRef, type InputHTMLAttributes } from 'react'

interface MapAutocompleteProps extends InputHTMLAttributes<HTMLInputElement> {
  onPlaceSelected: (place: { address: string; lat: number; lng: number }) => void
}

const libraries: ('places')[] = ['places']

export const MapAutocomplete = forwardRef<HTMLInputElement, MapAutocompleteProps>(
  ({ onPlaceSelected, ...props }, ref) => {
  const inputRef = useRef<HTMLInputElement | null>(null)

  const { isLoaded } = useJsApiLoader({
      id: 'google-map-script',
      googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
      libraries,
    })

    useEffect(() => {
      if (!isLoaded || !inputRef.current) return

      const ac = new google.maps.places.Autocomplete(inputRef.current, {
        types: ['address'],
        componentRestrictions: { country: 'in' },
      })

      ac.addListener('place_changed', () => {
        const place = ac.getPlace()
        if (place.geometry?.location) {
          onPlaceSelected({
            address: place.formatted_address || '',
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng(),
          })
        }
      })

      return () => {
        google.maps.event.clearInstanceListeners(ac)
      }
    }, [isLoaded, onPlaceSelected])

    return (
      <Input
        ref={(node) => {
          inputRef.current = node
          if (typeof ref === 'function') ref(node)
          else if (ref) ref.current = node
        }}
        {...props}
      />
    )
  },
)
MapAutocomplete.displayName = 'MapAutocomplete'
