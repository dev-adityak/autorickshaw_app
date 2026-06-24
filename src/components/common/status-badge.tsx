import { Badge } from '@/components/ui/badge'
import type { BookingStatus, DriverStatus, VehicleStatus } from '@/types'

type StatusType = BookingStatus | DriverStatus | VehicleStatus

const statusConfig: Record<string, { label: string; variant: 'success' | 'warning' | 'destructive' | 'info' | 'secondary' | 'default' }> = {
  pending: { label: 'Pending', variant: 'warning' },
  confirmed: { label: 'Confirmed', variant: 'info' },
  in_progress: { label: 'In Progress', variant: 'info' },
  completed: { label: 'Completed', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'destructive' },
  available: { label: 'Available', variant: 'success' },
  booked: { label: 'Booked', variant: 'warning' },
  maintenance: { label: 'Maintenance', variant: 'destructive' },
  offline: { label: 'Offline', variant: 'secondary' },
  online: { label: 'Online', variant: 'success' },
  on_trip: { label: 'On Trip', variant: 'info' },
}

interface StatusBadgeProps {
  status: StatusType
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status] || { label: status, variant: 'secondary' as const }
  return <Badge variant={config.variant}>{config.label}</Badge>
}
