import { useParams, useNavigate } from 'react-router-dom'
import { useBooking, useCancelBooking } from '@/hooks/use-bookings'
import { StatusBadge } from '@/components/common/status-badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PageLoader } from '@/components/common/loading-spinner'
import { GoogleMap } from '@/components/maps/google-map'
import { formatDateTime } from '@/lib/formatters'
import { ArrowLeft, MapPin, IndianRupee, Clock, Car } from 'lucide-react'

export function BookingDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: booking, isLoading } = useBooking(id!)
  const cancelBooking = useCancelBooking()

  if (isLoading) return <PageLoader />
  if (!booking) return <p className="text-center py-8 text-muted-foreground">Booking not found</p>

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <Button variant="outline" onClick={() => navigate('/dashboard/history')} className="border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50">
          <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to History
        </Button>
        {booking.status === 'pending' && (
          <Button
            variant="destructive"
            onClick={() => cancelBooking.mutate(booking.id)}
            disabled={cancelBooking.isPending}
            className="rounded-xl h-10 px-4 font-semibold"
          >
            Cancel Booking
          </Button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-5">
        {/* Ride details (Col Span 2) */}
        <div className="md:col-span-2 space-y-4">
          <Card className="rounded-[1.5rem] border border-slate-200 bg-white shadow-sm overflow-hidden">
            <CardHeader className="py-4 bg-slate-50 border-b border-slate-100">
              <CardTitle className="text-sm font-extrabold text-slate-800">Booking Summary</CardTitle>
              <CardDescription className="text-[10px]">Booking Reference: #{booking.id.slice(0, 8)}</CardDescription>
            </CardHeader>
            <CardContent className="p-5 space-y-4 text-xs">
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
                <span className="text-slate-500 font-semibold">Commute Status</span>
                <StatusBadge status={booking.status} />
              </div>
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
                <span className="text-slate-500 font-semibold">Fare Charged</span>
                <span className="text-emerald-600 font-extrabold text-sm flex items-center">
                  <IndianRupee className="w-3.5 h-3.5" /> {booking.fare.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
                <span className="text-slate-500 font-semibold">Vehicle Class</span>
                <span className="capitalize font-bold text-slate-800 flex items-center gap-1">
                  <Car className="w-4 h-4 text-slate-500" />
                  {booking.vehicleType}
                </span>
              </div>
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
                <span className="text-slate-500 font-semibold">Total Distance</span>
                <span className="font-bold text-slate-800">{booking.distance.toFixed(1)} km</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-semibold">Requested Time</span>
                <span className="font-bold text-slate-800 flex items-center gap-1">
                  <Clock className="w-4 h-4 text-slate-500" />
                  {formatDateTime(booking.createdAt)}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Locations detail */}
          <Card className="rounded-[1.5rem] border border-slate-200 bg-white shadow-sm overflow-hidden">
            <CardHeader className="py-3 bg-slate-50 border-b border-slate-100">
              <CardTitle className="text-xs font-bold text-slate-800">Trip Points</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-4 relative text-xs">
              <div className="absolute left-[25px] top-[26px] bottom-[26px] w-[1.5px] border-l border-dashed border-slate-300" />
              
              <div className="flex gap-3 items-start">
                <div className="h-6 w-6 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                  <MapPin className="w-3 h-3" />
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400">Pickup</span>
                  <p className="font-bold text-slate-700 mt-0.5">{booking.pickupLocation.address}</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="h-6 w-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center shrink-0 border border-slate-200">
                  <MapPin className="w-3 h-3" />
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400">Dropoff</span>
                  <p className="font-bold text-slate-700 mt-0.5">{booking.dropoffLocation.address}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map View (Col Span 3) */}
        <Card className="md:col-span-3 rounded-[1.5rem] border border-slate-200 bg-white shadow-sm overflow-hidden h-[360px] md:h-full">
          <GoogleMap
            center={{ lat: booking.pickupLocation.lat, lng: booking.pickupLocation.lng }}
            pickupCoords={booking.pickupLocation}
            dropoffCoords={booking.dropoffLocation}
            className="w-full h-full animate-fade-in"
          />
        </Card>
      </div>
    </div>
  )
}
