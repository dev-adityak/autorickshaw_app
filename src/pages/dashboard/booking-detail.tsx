import { useParams, useNavigate } from 'react-router-dom'
import { useBooking, useCancelBooking } from '@/hooks/use-bookings'
import { PageHeader } from '@/components/common/page-header'
import { StatusBadge } from '@/components/common/status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PageLoader } from '@/components/common/loading-spinner'
import { GoogleMap } from '@/components/maps/google-map'
import { formatDateTime, formatCurrency } from '@/lib/formatters'
import { ArrowLeft } from 'lucide-react'

export function BookingDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: booking, isLoading } = useBooking(id!)
  const cancelBooking = useCancelBooking()

  if (isLoading) return <PageLoader />
  if (!booking) return <p className="text-center py-8 text-muted-foreground">Booking not found</p>

  const markers = [
    { lat: booking.pickupLocation.lat, lng: booking.pickupLocation.lng, label: 'Pickup' },
    { lat: booking.dropoffLocation.lat, lng: booking.dropoffLocation.lng, label: 'Dropoff' },
  ]

  return (
    <div>
      <PageHeader title={`Booking #${booking.id.slice(0, 8)}`}>
        <Button variant="outline" onClick={() => navigate('/dashboard/bookings')}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
        {booking.status === 'pending' && (
          <Button
            variant="destructive"
            onClick={() => cancelBooking.mutate(booking.id)}
            disabled={cancelBooking.isPending}
          >
            Cancel Booking
          </Button>
        )}
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Booking Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status</span>
              <StatusBadge status={booking.status} />
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fare</span>
              <span className="font-semibold">{formatCurrency(booking.fare)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Vehicle Type</span>
              <span className="capitalize">{booking.vehicleType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Distance</span>
              <span>{booking.distance} km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Created</span>
              <span>{formatDateTime(booking.createdAt)}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Route</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground mb-1">PICKUP</p>
              <p className="text-sm font-medium">{booking.pickupLocation.address}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">DROPOFF</p>
              <p className="text-sm font-medium">{booking.dropoffLocation.address}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Map View</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[400px] rounded-lg overflow-hidden">
              <GoogleMap
                center={booking.pickupLocation}
                markers={markers}
                className="w-full h-full"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
