import { Input } from '@/components/ui/input'
import { useJsApiLoader } from '@react-google-maps/api'
import { useRef, useEffect, forwardRef, type InputHTMLAttributes, useState } from 'react'
import { MapPin } from 'lucide-react'

interface MapAutocompleteProps extends InputHTMLAttributes<HTMLInputElement> {
  onPlaceSelected: (place: { address: string; lat: number; lng: number }) => void
}

const libraries: ('places')[] = ['places']

// Popular Bangalore locations for mock selector fallback
const MOCK_PLACES = [
  { address: 'Indiranagar, Bengaluru, Karnataka, India', lat: 12.971899, lng: 77.641151 },
  { address: 'Koramangala, Bengaluru, Karnataka, India', lat: 12.927923, lng: 77.627108 },
  { address: 'MG Road, Bengaluru, Karnataka, India', lat: 12.974338, lng: 77.608307 },
  { address: 'Whitefield, Bengaluru, Karnataka, India', lat: 12.969812, lng: 77.749969 },
  { address: 'Electronic City Phase 1, Bengaluru, Karnataka, India', lat: 12.844903, lng: 77.663189 },
  { address: 'HSR Layout, Bengaluru, Karnataka, India', lat: 12.914142, lng: 77.641151 },
  { address: 'Jayanagar, Bengaluru, Karnataka, India', lat: 12.930774, lng: 77.583002 }
]

export const MapAutocomplete = forwardRef<HTMLInputElement, MapAutocompleteProps>(
  ({ onPlaceSelected, placeholder, className, ...props }, ref) => {
    const inputRef = useRef<HTMLInputElement | null>(null)
    const [inputValue, setInputValue] = useState('')
    const [showSuggestions, setShowSuggestions] = useState(false)
    const [filteredSuggestions, setFilteredSuggestions] = useState(MOCK_PLACES)

    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
    const isMockKey = !apiKey || apiKey === 'your_key'

    const { isLoaded } = useJsApiLoader({
      id: 'google-map-script',
      googleMapsApiKey: isMockKey ? '' : apiKey,
      libraries,
    })

    // Setup real Google Autocomplete if loaded
    useEffect(() => {
      if (!isLoaded || isMockKey || !inputRef.current) return

      const ac = new google.maps.places.Autocomplete(inputRef.current, {
        types: ['geocode'],
        componentRestrictions: { country: 'in' },
      })

      ac.addListener('place_changed', () => {
        const place = ac.getPlace()
        if (place.geometry?.location) {
          const address = place.formatted_address || place.name || ''
          setInputValue(address)
          onPlaceSelected({
            address,
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng(),
          })
        }
      })

      return () => {
        google.maps.event.clearInstanceListeners(ac)
      }
    }, [isLoaded, isMockKey, onPlaceSelected])

    // Handle mock filtering
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value
      setInputValue(val)
      
      if (isMockKey) {
        if (val.trim()) {
          const filtered = MOCK_PLACES.filter((p) =>
            p.address.toLowerCase().includes(val.toLowerCase())
          )
          setFilteredSuggestions(filtered)
          setShowSuggestions(true)
        } else {
          setFilteredSuggestions(MOCK_PLACES)
          setShowSuggestions(false)
        }
      }
    }

    const handleSelectSuggestion = (place: typeof MOCK_PLACES[0]) => {
      setInputValue(place.address)
      setShowSuggestions(false)
      onPlaceSelected({
        address: place.address,
        lat: place.lat,
        lng: place.lng
      })
    }

    return (
      <div className="relative w-full">
        <Input
          ref={(node) => {
            inputRef.current = node
            if (typeof ref === 'function') ref(node)
            else if (ref) ref.current = node
          }}
          type="text"
          placeholder={placeholder}
          value={inputValue}
          onChange={handleInputChange}
          onFocus={() => isMockKey && setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          className={`rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white pr-8 text-xs ${className}`}
          {...props}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
          <MapPin className="w-4 h-4" />
        </div>

        {/* Suggestion Dropdown in Mock Mode */}
        {isMockKey && showSuggestions && filteredSuggestions.length > 0 && (
          <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-lg max-h-48 overflow-y-auto divide-y divide-slate-100">
            {filteredSuggestions.map((place) => (
              <button
                key={place.address}
                type="button"
                onMouseDown={() => handleSelectSuggestion(place)}
                className="w-full text-left p-3 hover:bg-slate-50 text-xs text-slate-700 flex gap-2 items-start transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{place.address}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    )
  }
)

MapAutocomplete.displayName = 'MapAutocomplete'
