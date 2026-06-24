import { StatCard } from '@/components/common/stat-card'
import { PageHeader } from '@/components/common/page-header'
import { CalendarCheck, Car, Users, IndianRupee } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useBookings } from '@/hooks/use-bookings'

export function DashboardHomePage() {
  const { data: bookings } = useBookings()

  const stats = {
    totalBookings: bookings?.length || 0,
    activeRides: bookings?.filter((b) => b.status === 'in_progress').length || 0,
    completedToday: bookings?.filter(
      (b) => b.status === 'completed' && new Date(b.createdAt).toDateString() === new Date().toDateString(),
    ).length || 0,
    revenue: bookings
      ?.filter((b) => b.status === 'completed')
      .reduce((sum, b) => sum + b.fare, 0) || 0,
  }

  const recentBookings = bookings?.slice(0, 5) || []

  return (
    <div>
      <PageHeader title="Dashboard" description="Overview of your platform" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard title="Total Bookings" value={stats.totalBookings} icon={CalendarCheck} />
        <StatCard title="Active Rides" value={stats.activeRides} icon={Car} />
        <StatCard title="Completed Today" value={stats.completedToday} icon={Users} />
        <StatCard title="Revenue" value={`₹${stats.revenue}`} icon={IndianRupee} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          {recentBookings.length > 0 ? (
            <div className="space-y-3">
              {recentBookings.map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <p className="text-sm font-medium">{booking.pickupLocation.address}</p>
                    <p className="text-xs text-muted-foreground">
                      → {booking.dropoffLocation.address}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">₹{booking.fare}</p>
                    <p className="text-xs text-muted-foreground capitalize">{booking.status}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-8">No bookings yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
