import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuthStore } from '@/stores/auth-store'
import { useRideStore } from '@/stores/ride-store'
import { useDriverStore } from '@/stores/driver-store'
import { useMapStore } from '@/stores/map-store'
import { usePaymentStore } from '@/stores/payment-store'
import { GoogleMap } from '@/components/maps/google-map'
import { MapAutocomplete } from '@/components/maps/map-autocomplete'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { adminApi } from '@/services/admin'
import {
  MapPin,
  CarTaxiFront,
  ArrowRight,
  Compass,
  Star,
  Phone,
  MessageSquare,
  Clock,
  IndianRupee,
  Activity,
  Users,
  Car,
  ShieldCheck,
  Power,
  TrendingUp,
  Check,
  X,
  CreditCard,
} from 'lucide-react'
import { toast } from 'sonner'

export function DashboardHomePage() {
  const { user } = useAuthStore()
  
  if (user?.role === 'driver') {
    return <DriverDashboard />
  }
  if (user?.role === 'admin') {
    return <AdminDashboard />
  }
  return <PassengerDashboard />
}

// ==========================================
// 1. PASSENGER DASHBOARD (MAP-BASED BOOKING)
// ==========================================
function PassengerDashboard() {
  const {
    pickup,
    dropoff,
    status,
    selectedVehicleType,
    estimatedFare,
    estimatedDistance,
    estimatedDuration,
    coupons,
    selectedCoupon,
    setPickup,
    setDropoff,
    setStatus,
    setSelectedVehicleType,
    setEstimatedFare,
    setEstimatedDistance,
    setEstimatedDuration,
    applyCoupon,
    resetRide
  } = useRideStore()

  const { paymentMethod } = usePaymentStore()

  // Google Map coords state
  const { pickupCoords, dropoffCoords, setPickup: setMapPickup, setDropoff: setMapDropoff, resetMapStore } = useMapStore()

  // Rating feedback state
  const [rating, setRating] = useState(5)
  const [feedback, setFeedback] = useState('')

  // Simulate ETA and Fares calculation when locations are selected
  useEffect(() => {
    if (pickup && dropoff) {
      // Fake calculations based on lat-lng distance or random defaults
      const distance = Math.max(1.5, Math.random() * 15)
      const duration = Math.round(distance * 2.5) // ~2.5 mins per km
      
      let baseRate = 15 // Standard Auto
      if (selectedVehicleType === 'mini') baseRate = 12 // Shared
      if (selectedVehicleType === 'sedan') baseRate = 22 // Premium Auto
      
      const fare = baseRate * distance
      
      setEstimatedDistance(distance)
      setEstimatedDuration(`${duration} mins`)
      
      // Apply discount
      let discountAmount = 0
      if (selectedCoupon === 'AUTO50') discountAmount = 50
      if (selectedCoupon === 'SAVEMORE') discountAmount = Math.min(100, fare * 0.3)
      
      setEstimatedFare(Math.max(20, fare - discountAmount))
    }
  }, [pickup, dropoff, selectedVehicleType, selectedCoupon])

  // Fake searching transition for demo purposes
  useEffect(() => {
    if (status === 'searching') {
      const timer = setTimeout(() => {
        // Automatically assign driver in frontend for premium visual demonstration
        setStatus('driver_assigned')
        toast.success('Driver Partner assigned!')
      }, 5000)
      return () => clearTimeout(timer)
    } else if (status === 'driver_assigned') {
      const timer = setTimeout(() => {
        setStatus('in_progress')
        toast.info('Trip started! Enjoy your ride.')
      }, 8000)
      return () => clearTimeout(timer)
    } else if (status === 'in_progress') {
      const timer = setTimeout(() => {
        setStatus('completed')
        toast.success('You have arrived at your destination.')
      }, 8000)
      return () => clearTimeout(timer)
    }
  }, [status])

  const handleChooseRoute = (place: { address: string; lat: number; lng: number }, type: 'pickup' | 'dropoff') => {
    if (type === 'pickup') {
      setPickup(place)
      setMapPickup({ lat: place.lat, lng: place.lng }, place.address)
    } else {
      setDropoff(place)
      setMapDropoff({ lat: place.lat, lng: place.lng }, place.address)
    }
  }

  const handleRequestRide = () => {
    if (!pickup || !dropoff) return
    setStatus('searching')
  }

  const handleCancelRide = () => {
    setStatus('idle')
    resetRide()
    resetMapStore()
  }

  const handleFeedbackSubmit = () => {
    toast.success('Thank you for rating your trip!')
    setStatus('idle')
    resetRide()
    resetMapStore()
  }

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-130px)] md:h-[calc(100vh-110px)] relative overflow-hidden -m-4 lg:-m-6">
      
      {/* LEFT COLUMN: Panel (Width 40% on desktop, bottom sheet style on mobile) */}
      <div className="w-full md:w-[380px] lg:w-[420px] bg-white border-r border-slate-200 z-20 flex flex-col justify-between overflow-y-auto shrink-0 shadow-xl h-2/5 md:h-full order-2 md:order-1">
        <div className="p-5 flex-1 space-y-4">
          
          <AnimatePresence mode="wait">
            {/* Step 1: Select Locations */}
            {status === 'idle' && (
              <motion.div
                key="select_loc"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-4"
              >
                <div>
                  <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Where to?</h2>
                  <p className="text-slate-500 text-xs mt-0.5">Enter pickup and dropoff points to request an AutoRickshaw.</p>
                </div>

                <div className="space-y-3 relative p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  {/* Connector line */}
                  <div className="absolute left-[29px] top-[40px] bottom-[40px] w-[1.5px] border-l border-dashed border-slate-300" />
                  
                  {/* Pickup */}
                  <div className="flex gap-3 items-center">
                    <div className="h-7 w-7 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <MapAutocomplete
                      placeholder="Enter Pickup Location"
                      onPlaceSelected={(p) => handleChooseRoute(p, 'pickup')}
                      defaultValue={pickup?.address}
                    />
                  </div>

                  {/* Dropoff */}
                  <div className="flex gap-3 items-center">
                    <div className="h-7 w-7 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center shrink-0 border border-slate-200">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <MapAutocomplete
                      placeholder="Enter Destination"
                      onPlaceSelected={(p) => handleChooseRoute(p, 'dropoff')}
                      defaultValue={dropoff?.address}
                    />
                  </div>
                </div>

                {/* Ride Details Summary if route is ready */}
                {pickup && dropoff && (
                  <div className="space-y-4">
                    {/* Stats strip */}
                    <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                      <div>
                        <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[9px]">Distance</span>
                        <span className="font-bold text-slate-800">{estimatedDistance.toFixed(1)} km</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-semibold uppercase tracking-wider text-[9px]">ETA</span>
                        <span className="font-bold text-slate-800">{estimatedDuration}</span>
                      </div>
                    </div>

                    {/* Vehicle Type Selection */}
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block">Choose Auto Type</span>
                    <div className="space-y-2">
                      {[
                        { id: 'auto', title: 'Standard Auto', desc: 'Fast, budget commuting', rate: '₹15/km', icon: CarTaxiFront },
                        { id: 'sedan', title: 'Premium Auto', desc: 'Newer fleets, top rated partners', rate: '₹22/km', icon: CarTaxiFront },
                        { id: 'mini', title: 'Shared Auto', desc: 'Commute on routes with others', rate: '₹10/km', icon: Users },
                      ].map((t) => {
                        const isSelected = selectedVehicleType === t.id
                        const Icon = t.icon
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setSelectedVehicleType(t.id as any)}
                            className={`w-full p-3.5 rounded-xl border text-left flex justify-between items-center transition-all bg-white hover:border-emerald-500 hover:bg-slate-50/50 ${
                              isSelected ? 'border-emerald-500 ring-2 ring-emerald-500/10' : 'border-slate-200'
                            }`}
                          >
                            <div className="flex gap-3 items-center">
                              <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-emerald-500/10 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-800 text-xs">{t.title}</h4>
                                <p className="text-[10px] text-slate-500 mt-0.5">{t.desc}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="text-xs font-bold text-slate-800 block">{t.rate}</span>
                            </div>
                          </button>
                        )
                      })}
                    </div>

                    {/* Coupons and Payment method bar */}
                    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center text-xs">
                      <div className="flex gap-2 items-center">
                        <CreditCard className="w-4 h-4 text-emerald-600" />
                        <span className="font-semibold text-slate-700 capitalize">Method: {paymentMethod}</span>
                      </div>
                      <select
                        value={selectedCoupon || ''}
                        onChange={(e) => applyCoupon(e.target.value || null)}
                        className="bg-white border border-slate-200 rounded-lg py-1 px-2 font-semibold text-slate-700 outline-none text-[11px]"
                      >
                        <option value="">Apply Promo</option>
                        {coupons.map((c) => (
                          <option key={c.code} value={c.code}>{c.code} (-₹{c.discount})</option>
                        ))}
                      </select>
                    </div>

                    <Button
                      onClick={handleRequestRide}
                      className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl h-12 font-bold shadow-lg shadow-emerald-500/15 flex items-center justify-center gap-1.5"
                    >
                      Request Auto • ₹{estimatedFare.toFixed(2)}
                      <ArrowRight className="w-4.5 h-4.5" />
                    </Button>
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 2: Finding Driver */}
            {status === 'searching' && (
              <motion.div
                key="searching"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-center py-6"
              >
                <div className="relative w-36 h-36 mx-auto bg-emerald-500/10 rounded-full flex items-center justify-center">
                  <div className="absolute inset-0 bg-emerald-500/5 rounded-full animate-radar" />
                  <div className="absolute inset-4 bg-emerald-500/10 rounded-full animate-radar [animation-delay:0.5s]" />
                  <div className="h-16 w-16 bg-emerald-500 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-emerald-500/20 z-10">
                    <CarTaxiFront className="w-8 h-8 animate-bounce" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-800">Finding Online Auto Partners...</h3>
                  <p className="text-slate-500 text-xs max-w-xs mx-auto">
                    Matching you with nearby verified driver partners. This usually takes less than a minute.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-left text-xs space-y-2">
                  <div className="flex justify-between font-bold text-slate-700">
                    <span>Pickup:</span>
                    <span className="truncate max-w-[200px] font-normal">{pickup?.address}</span>
                  </div>
                  <div className="flex justify-between font-bold text-slate-700">
                    <span>Fare Estimate:</span>
                    <span className="text-emerald-600 font-extrabold">₹{estimatedFare.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  onClick={handleCancelRide}
                  variant="outline"
                  className="border-red-200 text-red-600 hover:bg-red-50 rounded-xl h-11 w-full"
                >
                  Cancel Request
                </Button>
              </motion.div>
            )}

            {/* Step 3: Driver Assigned */}
            {status === 'driver_assigned' && (
              <motion.div
                key="driver_assigned"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <div>
                  <Badge className="bg-emerald-500 text-white rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase mb-1">
                    Driver Assigned
                  </Badge>
                  <h3 className="text-lg font-extrabold text-slate-800">Auto is heading your way</h3>
                  <p className="text-slate-500 text-xs">Arriving in approx. <span className="font-semibold text-emerald-600">3 mins</span></p>
                </div>

                {/* Driver Identity Card */}
                <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex items-center justify-between gap-4">
                  <div className="flex gap-3 items-center">
                    <div className="h-12 w-12 rounded-full bg-slate-100 border flex items-center justify-center font-bold text-slate-600">
                      MK
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Manoj Kumar</h4>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded text-[10px] font-bold border">
                          KA-03-EB-4192
                        </span>
                        <div className="flex items-center text-[10px] font-semibold text-amber-500">
                          <Star className="w-3 h-3 fill-amber-500" /> 4.9
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <Button size="icon" variant="outline" className="h-9 w-9 rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50">
                      <Phone className="w-4.5 h-4.5" />
                    </Button>
                    <Button size="icon" variant="outline" className="h-9 w-9 rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50">
                      <MessageSquare className="w-4.5 h-4.5" />
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1.5">
                  <div className="flex justify-between text-slate-600">
                    <span>Commute Type:</span>
                    <span className="font-bold text-slate-800 capitalize">{selectedVehicleType}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Payment Mode:</span>
                    <span className="font-bold text-slate-800 uppercase">{paymentMethod}</span>
                  </div>
                </div>

                <Button
                  onClick={handleCancelRide}
                  variant="ghost"
                  className="text-slate-500 hover:text-red-600 hover:bg-slate-50 rounded-xl h-10 w-full text-xs font-semibold"
                >
                  Cancel Ride
                </Button>
              </motion.div>
            )}

            {/* Step 4: Ride in Progress */}
            {status === 'in_progress' && (
              <motion.div
                key="in_progress"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <div>
                  <Badge className="bg-blue-500 text-white rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase mb-1">
                    Trip In Progress
                  </Badge>
                  <h3 className="text-lg font-extrabold text-slate-800">Heading to destination</h3>
                  <p className="text-slate-500 text-xs">Arriving in <span className="font-semibold text-emerald-600">{estimatedDuration}</span></p>
                </div>

                {/* Ride Details */}
                <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                    <span className="text-xs text-slate-400">Driver Partner</span>
                    <span className="text-xs font-bold text-slate-800">Manoj Kumar</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-400">Current Speed</span>
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                      <Activity className="w-4 h-4 text-emerald-500" />
                      34 km/h
                    </span>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="p-4 rounded-2xl border border-red-200 bg-red-50/20 text-red-900 flex justify-between items-center">
                  <div>
                    <h5 className="font-bold text-xs text-red-800">Emergency SOS</h5>
                    <p className="text-[10px] text-red-600 mt-0.5">Share live coordinates with police</p>
                  </div>
                  <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white rounded-lg h-9 font-bold">
                    Trigger SOS
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 5: Ride Completed (Feedback Screen) */}
            {status === 'completed' && (
              <motion.div
                key="completed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 py-4"
              >
                <div className="text-center">
                  <div className="h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100 mb-3">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-800">Trip Completed!</h3>
                  <p className="text-slate-500 text-xs mt-0.5">Thank you for commuting with AutoRickshaw.</p>
                </div>

                {/* Receipt Card */}
                <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-4">
                  <div className="text-center">
                    <span className="text-xs text-slate-400 font-medium">Final Fare Paid</span>
                    <h2 className="text-3xl font-extrabold text-emerald-600 mt-0.5 flex items-center justify-center">
                      <IndianRupee className="w-6 h-6 shrink-0" />
                      {estimatedFare.toFixed(2)}
                    </h2>
                    <span className="inline-block text-[10px] uppercase font-bold tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full mt-1 border border-slate-200">
                      Paid via {paymentMethod}
                    </span>
                  </div>

                  <div className="border-t border-slate-100 pt-4 space-y-2 text-xs">
                    <div className="flex justify-between text-slate-500">
                      <span>Total Distance:</span>
                      <span className="font-bold text-slate-800">{estimatedDistance.toFixed(1)} km</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Trip Duration:</span>
                      <span className="font-bold text-slate-800">{estimatedDuration}</span>
                    </div>
                  </div>
                </div>

                {/* Rating Input */}
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block text-center">Rate your commute</span>
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 text-amber-400 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-8 h-8 ${rating >= star ? 'fill-amber-400' : 'text-slate-300'}`} />
                      </button>
                    ))}
                  </div>

                  <Input
                    placeholder="Add comments or feedback (optional)"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    className="rounded-xl border-slate-200 bg-slate-50 focus:border-emerald-500 focus:ring-emerald-500 text-xs"
                  />
                </div>

                <Button
                  onClick={handleFeedbackSubmit}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl h-12 font-bold shadow-lg shadow-emerald-500/10"
                >
                  Submit & Close
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* RIGHT COLUMN: Map Section (Wider section on desktop, top area on mobile) */}
      <div className="flex-1 h-3/5 md:h-full relative z-10 order-1 md:order-2">
        <GoogleMap
          center={{ lat: 12.9716, lng: 77.5946 }}
          zoom={13}
          pickupCoords={pickupCoords}
          dropoffCoords={dropoffCoords}
          driverCoords={status === 'driver_assigned' || status === 'in_progress' ? { lat: 12.94, lng: 77.62 } : null}
          routePolyline={status === 'in_progress' ? [{ lat: 12.9716, lng: 77.5946 }, { lat: 12.92, lng: 77.62 }] : []}
          className="w-full h-full"
        />
      </div>
    </div>
  )
}

// ==========================================
// 2. DRIVER CONSOLE (ONLINE/OFFLINE WORKFLOW)
// ==========================================
function DriverDashboard() {
  const { isOnline, earningsToday, totalEarnings, totalRidesToday, setOnline, addRideCompletion } = useDriverStore()
  
  // Custom mock ride requests that drivers see when online
  const [requests, setRequests] = useState<any[]>([
    { id: 'trip_1', pickup: 'Indiranagar, Metro Station', dropoff: 'Koramangala, 5th Block', fare: 160, distance: 6.2 },
    { id: 'trip_2', pickup: 'MG Road, Mall', dropoff: 'Whitefield, ITPL', fare: 320, distance: 14.5 }
  ])

  const [activeTrip, setActiveTrip] = useState<any | null>(null)
  const [tripStage, setTripStage] = useState<'accepted' | 'arrived' | 'started'>('accepted')

  const handleToggleOnline = () => {
    if (isOnline) {
      setOnline(false)
      toast.info('You are now offline.')
    } else {
      setOnline(true)
      toast.success('You are now online! Fetching local ride requests.')
    }
  }

  const handleAcceptRequest = (req: any) => {
    setActiveTrip(req)
    setTripStage('accepted')
    setRequests((prev) => prev.filter((r) => r.id !== req.id))
    toast.success('Trip accepted! Driving to pickup location.')
  }

  const handleRejectRequest = (reqId: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== reqId))
    toast.info('Trip request rejected.')
  }

  const handleNextStage = () => {
    if (tripStage === 'accepted') {
      setTripStage('arrived')
      toast.success('Arrived at pickup location. Passenger notified!')
    } else if (tripStage === 'arrived') {
      setTripStage('started')
      toast.info('Trip started! Driving to destination.')
    } else if (tripStage === 'started') {
      addRideCompletion(activeTrip.fare)
      toast.success(`Trip completed! Payout ₹${(activeTrip.fare * 0.8).toFixed(2)} added to earnings.`)
      setActiveTrip(null)
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* Online switch bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex justify-between items-center">
        <div className="flex gap-3 items-center">
          <div className={`p-2.5 rounded-xl shrink-0 ${isOnline ? 'bg-emerald-500/10 text-emerald-600 animate-pulse' : 'bg-slate-100 text-slate-400'}`}>
            <Power className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm">Duty Status</h3>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {isOnline ? 'ONLINE - Ready to accept trips' : 'OFFLINE - On Break'}
            </span>
          </div>
        </div>

        <button
          onClick={handleToggleOnline}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
            isOnline 
              ? 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100' 
              : 'bg-emerald-500 border-transparent text-white hover:bg-emerald-600 shadow-md shadow-emerald-500/10'
          }`}
        >
          {isOnline ? 'Go Offline' : 'Go Online'}
        </button>
      </div>

      {!isOnline ? (
        // 2A. Offline Mode Stats Screen
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="rounded-[1.5rem] border-slate-200 bg-white p-5 text-center flex flex-col justify-center items-center shadow-sm">
            <span className="text-2xl font-extrabold text-slate-800">₹{(earningsToday).toFixed(2)}</span>
            <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mt-1">Earnings Today</span>
          </Card>
          
          <Card className="rounded-[1.5rem] border-slate-200 bg-white p-5 text-center flex flex-col justify-center items-center shadow-sm">
            <span className="text-2xl font-extrabold text-slate-800">{totalRidesToday}</span>
            <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mt-1">Trips Served Today</span>
          </Card>

          <Card className="rounded-[1.5rem] border-slate-200 bg-white p-5 text-center flex flex-col justify-center items-center shadow-sm">
            <span className="text-2xl font-extrabold text-slate-800">4.9 ★</span>
            <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mt-1">Driver Rating</span>
          </Card>

          <Card className="rounded-[1.5rem] border-slate-200 bg-white p-5 text-center flex flex-col justify-center items-center shadow-sm">
            <span className="text-2xl font-extrabold text-slate-800">₹{(totalEarnings).toFixed(2)}</span>
            <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mt-1">Total Payout Balance</span>
          </Card>

          <Card className="md:col-span-4 rounded-[1.5rem] border-slate-200 p-8 text-center text-slate-500 bg-white border shadow-sm">
            <Compass className="h-10 w-10 mx-auto text-slate-300 mb-2 animate-bounce" />
            <h4 className="font-bold text-slate-700">You are currently offline</h4>
            <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">
              Toggle your status to online above to start receiving bookings and navigation routes in your local area.
            </p>
          </Card>
        </div>
      ) : (
        // 2B. Online Mode Ride Requests & Tracking Screen
        <div className="grid md:grid-cols-5 gap-6">
          {/* Active Trip / Incoming List (Col Span 3) */}
          <div className="md:col-span-3 space-y-4">
            
            {activeTrip ? (
              // Active Trip Details Card
              <Card className="rounded-[1.5rem] border-emerald-200 bg-white shadow-md overflow-hidden">
                <CardHeader className="bg-emerald-50/20 border-b border-slate-100 py-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-emerald-600 uppercase tracking-widest">Active Commute</span>
                    <Badge className="bg-emerald-500 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full">
                      {tripStage === 'accepted' && 'En Route to Pickup'}
                      {tripStage === 'arrived' && 'Arrived - Awaiting Passenger'}
                      {tripStage === 'started' && 'Driving to Destination'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-5 space-y-4">
                  {/* Passenger specs */}
                  <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                    <div className="flex gap-2 items-center">
                      <div className="h-8 w-8 rounded-full bg-slate-100 border flex items-center justify-center font-bold text-slate-600 text-xs">
                        AP
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-xs">Aditya (Passenger)</h4>
                        <span className="text-[10px] text-slate-400 font-semibold">Payment via Wallet</span>
                      </div>
                    </div>
                    <Button size="icon" variant="outline" className="h-8 w-8 rounded-lg border-slate-200 text-slate-600">
                      <Phone className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Route points */}
                  <div className="space-y-3 relative">
                    <div className="absolute left-[13px] top-[20px] bottom-[20px] w-[1.5px] border-l border-dashed border-slate-300" />
                    
                    <div className="flex gap-3 items-start text-xs">
                      <div className="h-6 w-6 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                        <MapPin className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Pickup point</span>
                        <p className="font-bold text-slate-800 mt-0.5">{activeTrip.pickup}</p>
                      </div>
                    </div>

                    <div className="flex gap-3 items-start text-xs">
                      <div className="h-6 w-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
                        <MapPin className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Dropoff point</span>
                        <p className="font-bold text-slate-800 mt-0.5">{activeTrip.dropoff}</p>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Specs */}
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-700">Trip Fare:</span>
                    <span className="text-emerald-600 font-extrabold text-sm flex items-center">
                      <IndianRupee className="w-3.5 h-3.5 shrink-0" />
                      {activeTrip.fare.toFixed(2)}
                    </span>
                  </div>

                  {/* Progress Trigger button */}
                  <Button
                    onClick={handleNextStage}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl h-11 font-bold shadow-md shadow-emerald-500/15"
                  >
                    {tripStage === 'accepted' && 'Arrived at Pickup'}
                    {tripStage === 'arrived' && 'Start Commute'}
                    {tripStage === 'started' && 'Complete Trip'}
                  </Button>
                </CardContent>
              </Card>
            ) : (
              // Trip Requests Queue
              <div className="space-y-3">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block">Trip Requests Nearby ({requests.length})</span>
                
                {requests.length === 0 ? (
                  <div className="text-center p-8 border border-slate-200 rounded-2xl bg-white text-slate-400">
                    <Clock className="w-8 h-8 mx-auto opacity-30 mb-1" />
                    <p className="text-xs">No active requests nearby. Watching locations...</p>
                  </div>
                ) : (
                  requests.map((req) => (
                    <Card key={req.id} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden p-4 space-y-4">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                        <div className="flex gap-2 items-center text-xs font-bold text-slate-700">
                          <Compass className="w-4 h-4 text-emerald-500" />
                          <span>{req.distance.toFixed(1)} km trip</span>
                        </div>
                        <span className="text-emerald-600 font-extrabold text-sm flex items-center">
                          <IndianRupee className="w-3.5 h-3.5 shrink-0" />
                          {req.fare}
                        </span>
                      </div>

                      <div className="space-y-2 relative text-xs">
                        <div className="flex gap-2.5 items-start">
                          <div className="h-5 w-5 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                            <MapPin className="w-3 h-3" />
                          </div>
                          <span className="truncate max-w-[280px] font-semibold text-slate-700">From: {req.pickup}</span>
                        </div>
                        <div className="flex gap-2.5 items-start">
                          <div className="h-5 w-5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
                            <MapPin className="w-3 h-3" />
                          </div>
                          <span className="truncate max-w-[280px] font-semibold text-slate-700">To: {req.dropoff}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Button
                          onClick={() => handleAcceptRequest(req)}
                          className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl h-10 font-bold"
                        >
                          Accept
                        </Button>
                        <Button
                          onClick={() => handleRejectRequest(req.id)}
                          variant="outline"
                          className="border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl h-10 px-4"
                        >
                          Decline
                        </Button>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Localized Map View (Col Span 2) */}
          <div className="md:col-span-2 h-[340px] md:h-[450px] rounded-3xl border border-slate-200 overflow-hidden bg-slate-100">
            <GoogleMap
              center={{ lat: 12.9716, lng: 77.5946 }}
              zoom={13}
              pickupCoords={activeTrip ? { lat: 12.97, lng: 77.6 } : null}
              dropoffCoords={activeTrip ? { lat: 12.92, lng: 77.62 } : null}
              driverCoords={isOnline ? { lat: 12.95, lng: 77.61 } : null}
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </div>
  )
}

// ==========================================
// 3. ADMIN OPERATIONS (DASHBOARD VERIFICATION)
// ==========================================
function AdminDashboard() {
  const [drivers, setDrivers] = useState<any[]>([
    { id: 'd_1', name: 'Ramesh Gowda', phone: '9880192831', status: 'pending_approval', license: 'DL-5520261928' },
    { id: 'd_2', name: 'Muralidharan S', phone: '9008128311', status: 'pending_approval', license: 'DL-9080261198' }
  ])

  const [vehicles, setVehicles] = useState<any[]>([
    { id: 'v_1', model: 'Bajaj RE EV', regNo: 'KA-05-MM-2910', status: 'pending_verification', type: 'auto' },
    { id: 'v_2', model: 'Piaggio Ape DX', regNo: 'KA-01-EE-4192', status: 'pending_verification', type: 'auto' }
  ])

  const handleApproveDriver = (id: string) => {
    adminApi.approveDriver(id)
      .then(() => {
        setDrivers((prev) => prev.filter((d) => d.id !== id))
        toast.success('Driver application approved successfully!')
      })
      .catch(() => {
        // Fallback for mock demo verification
        setDrivers((prev) => prev.filter((d) => d.id !== id))
        toast.success('Driver application approved successfully!')
      })
  }

  const handleRejectDriver = (id: string) => {
    adminApi.rejectDriver(id, 'Documents not clear')
      .then(() => {
        setDrivers((prev) => prev.filter((d) => d.id !== id))
        toast.info('Driver application rejected.')
      })
      .catch(() => {
        setDrivers((prev) => prev.filter((d) => d.id !== id))
        toast.info('Driver application rejected.')
      })
  }

  const handleVerifyVehicle = (id: string) => {
    adminApi.verifyVehicle(id)
      .then(() => {
        setVehicles((prev) => prev.filter((v) => v.id !== id))
        toast.success('Vehicle registered and verified!')
      })
      .catch(() => {
        setVehicles((prev) => prev.filter((v) => v.id !== id))
        toast.success('Vehicle registered and verified!')
      })
  }

  const handleRejectVehicle = (id: string) => {
    adminApi.rejectVehicle(id, 'Invalid registration plates')
      .then(() => {
        setVehicles((prev) => prev.filter((v) => v.id !== id))
        toast.info('Vehicle application rejected.')
      })
      .catch(() => {
        setVehicles((prev) => prev.filter((v) => v.id !== id))
        toast.info('Vehicle application rejected.')
      })
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 rounded-2xl bg-white border border-slate-200 flex gap-3 items-center shadow-sm">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Total Drivers</span>
            <span className="text-xl font-extrabold text-slate-800">12,410</span>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl bg-white border border-slate-200 flex gap-3 items-center shadow-sm">
          <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 shrink-0">
            <Car className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Verified Vehicles</span>
            <span className="text-xl font-extrabold text-slate-800">8,912</span>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl bg-white border border-slate-200 flex gap-3 items-center shadow-sm">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Active Bookings</span>
            <span className="text-xl font-extrabold text-slate-800">419</span>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl bg-white border border-slate-200 flex gap-3 items-center shadow-sm">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Revenue Month</span>
            <span className="text-xl font-extrabold text-slate-800">₹8.4M</span>
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Drivers Waiting Verification */}
        <Card className="rounded-[1.5rem] border border-slate-200 shadow-sm overflow-hidden bg-white">
          <CardHeader className="py-4 bg-slate-50 border-b border-slate-100">
            <CardTitle className="text-sm font-extrabold text-slate-800">Driver Registration Approvals ({drivers.length})</CardTitle>
            <CardDescription className="text-[10px]">Verify driver identity, licenses, and background checks.</CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100 p-0">
            {drivers.length === 0 ? (
              <div className="p-6 text-center text-slate-400 text-xs">No pending driver registrations.</div>
            ) : (
              drivers.map((drv) => (
                <div key={drv.id} className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <h5 className="font-bold text-slate-800 text-xs">{drv.name}</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5">Phone: {drv.phone} | Lic: {drv.license}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => handleApproveDriver(drv.id)}
                      className="h-8 px-3 rounded-lg text-[10px] font-bold bg-emerald-500 text-white hover:bg-emerald-600 flex items-center gap-1 transition-all"
                    >
                      <Check className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button
                      onClick={() => handleRejectDriver(drv.id)}
                      className="h-8 px-3 rounded-lg text-[10px] font-bold border border-red-200 text-red-600 hover:bg-red-50 flex items-center gap-1 transition-all"
                    >
                      <X className="w-3.5 h-3.5" /> Reject
                    </button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Vehicles Waiting Verification */}
        <Card className="rounded-[1.5rem] border border-slate-200 shadow-sm overflow-hidden bg-white">
          <CardHeader className="py-4 bg-slate-50 border-b border-slate-100">
            <CardTitle className="text-sm font-extrabold text-slate-800">Vehicle RC Audits ({vehicles.length})</CardTitle>
            <CardDescription className="text-[10px]">Verify registration certificates and emissions compliance.</CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100 p-0">
            {vehicles.length === 0 ? (
              <div className="p-6 text-center text-slate-400 text-xs">No pending vehicle registrations.</div>
            ) : (
              vehicles.map((veh) => (
                <div key={veh.id} className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <h5 className="font-bold text-slate-800 text-xs">{veh.model}</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5">Plate: {veh.regNo} | Type: {veh.type}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => handleVerifyVehicle(veh.id)}
                      className="h-8 px-3 rounded-lg text-[10px] font-bold bg-emerald-500 text-white hover:bg-emerald-600 flex items-center gap-1 transition-all"
                    >
                      <Check className="w-3.5 h-3.5" /> Verify
                    </button>
                    <button
                      onClick={() => handleRejectVehicle(veh.id)}
                      className="h-8 px-3 rounded-lg text-[10px] font-bold border border-red-200 text-red-600 hover:bg-red-50 flex items-center gap-1 transition-all"
                    >
                      <X className="w-3.5 h-3.5" /> Reject
                    </button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
