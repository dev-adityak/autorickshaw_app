import { useUserRides } from '@/hooks/use-rides'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, MapPin, Navigation, IndianRupee, Clock, ArrowRight, RefreshCw } from 'lucide-react'
import { format } from 'date-fns'
import { Skeleton } from '@/components/ui/skeleton'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function RideHistoryPage() {
  const { data: rides, isLoading, error, refetch } = useUserRides()

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-500/10 text-emerald-600 border-emerald-200'
      case 'cancelled':
        return 'bg-red-500/10 text-red-600 border-red-200'
      case 'in_progress':
        return 'bg-blue-500/10 text-blue-600 border-blue-200'
      case 'confirmed':
        return 'bg-amber-500/10 text-amber-600 border-amber-200'
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200'
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
            <Clock className="h-8 w-8 text-emerald-600" />
            Ride History
          </h1>
          <p className="text-slate-500 text-sm mt-1">Review details of your completed, scheduled, and cancelled rides.</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          className="border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl"
        >
          <RefreshCw className="w-4 h-4 mr-1.5" />
          Refresh
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="p-6 border border-slate-200 rounded-3xl bg-white space-y-4">
              <div className="flex justify-between">
                <Skeleton className="h-6 w-32 rounded-lg" />
                <Skeleton className="h-6 w-20 rounded-lg" />
              </div>
              <Skeleton className="h-4 w-2/3 rounded-lg" />
              <Skeleton className="h-4 w-1/2 rounded-lg" />
            </div>
          ))}
        </div>
      ) : error ? (
        <Card className="rounded-[1.5rem] border-slate-200 p-8 text-center text-slate-500">
          <p className="font-semibold text-red-600">Failed to load ride history</p>
          <p className="text-xs mt-1">Please check your network and try again.</p>
        </Card>
      ) : !rides || rides.length === 0 ? (
        <Card className="rounded-[1.5rem] border-slate-200 p-12 text-center text-slate-500 bg-white">
          <Navigation className="h-12 w-12 mx-auto text-slate-300 mb-3 animate-bounce" />
          <h3 className="font-bold text-lg text-slate-800">No rides yet</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
            Book your first AutoRickshaw ride now and commute comfortably across the city.
          </p>
          <Button asChild className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl h-10 mt-5 font-semibold px-6">
            <Link to="/dashboard">Book Now</Link>
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {rides.map((ride) => (
            <Card key={ride.id} className="rounded-[1.5rem] border-slate-200 shadow-sm bg-white overflow-hidden hover:shadow-md transition-all">
              <CardContent className="p-6">
                
                {/* Header section */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-semibold text-slate-600">
                      {format(new Date(ride.createdAt), 'dd MMM yyyy, hh:mm a')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={`rounded-full px-3 py-0.5 text-xs font-semibold uppercase ${getStatusColor(ride.status)}`}>
                      {ride.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>

                {/* Locations Info */}
                <div className="py-4 space-y-3 relative">
                  {/* Bullet connector */}
                  <div className="absolute left-[13px] top-[26px] bottom-[26px] w-[1.5px] border-l border-dashed border-slate-300" />

                  {/* Pickup */}
                  <div className="flex gap-3 items-start">
                    <div className="h-7 w-7 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0 z-10 border border-emerald-100">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-400">Pickup</span>
                      <p className="text-slate-800 text-sm font-semibold mt-0.5">{ride.pickupLocation.address}</p>
                    </div>
                  </div>

                  {/* Dropoff */}
                  <div className="flex gap-3 items-start">
                    <div className="h-7 w-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 z-10 border border-slate-200">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-400">Dropoff</span>
                      <p className="text-slate-800 text-sm font-semibold mt-0.5">{ride.dropoffLocation.address}</p>
                    </div>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap justify-between items-center gap-4">
                  
                  {/* Distance & Fare */}
                  <div className="flex gap-6 items-center">
                    <div>
                      <span className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase">Distance</span>
                      <span className="text-slate-800 text-sm font-bold">{ride.distance.toFixed(1)} km</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase">Fare Amount</span>
                      <span className="text-emerald-600 text-sm font-extrabold flex items-center">
                        <IndianRupee className="w-3.5 h-3.5 shrink-0" />
                        {ride.fare.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Driver summary if assigned */}
                  {ride.driver ? (
                    <div className="flex items-center gap-2">
                      <div className="h-9 w-9 rounded-full bg-slate-100 border flex items-center justify-center text-slate-600 text-xs font-bold font-display uppercase">
                        {ride.driver.user?.name.slice(0, 2) || 'DR'}
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase">Driver</span>
                        <span className="text-slate-800 text-xs font-semibold">{ride.driver.user?.name || 'Driver Assigned'}</span>
                      </div>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400 italic">No driver details</span>
                  )}

                  {/* Action link */}
                  <Button asChild variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg">
                    <Link to={`/dashboard/bookings/${ride.id}`}>
                      Details <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
