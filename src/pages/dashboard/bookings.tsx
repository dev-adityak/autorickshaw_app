import { PageHeader } from '@/components/common/page-header'
import { DataTable } from '@/components/tables/data-table'
import { StatusBadge } from '@/components/common/status-badge'
import { Button } from '@/components/ui/button'
import { useBookings } from '@/hooks/use-bookings'
import { createColumnHelper } from '@tanstack/react-table'
import type { Booking } from '@/types'
import { formatDateTime, formatCurrency } from '@/lib/formatters'
import { Link } from 'react-router-dom'
import { Plus, Eye } from 'lucide-react'

const columnHelper = createColumnHelper<Booking>()

const columns = [
  columnHelper.accessor('id', {
    header: 'ID',
    cell: (info) => <span className="font-mono text-xs">{info.getValue().slice(0, 8)}...</span>,
  }),
  columnHelper.accessor('pickupLocation.address', {
    header: 'Pickup',
    cell: (info) => <span className="max-w-[200px] truncate block">{info.getValue()}</span>,
  }),
  columnHelper.accessor('dropoffLocation.address', {
    header: 'Dropoff',
    cell: (info) => <span className="max-w-[200px] truncate block">{info.getValue()}</span>,
  }),
  columnHelper.accessor('fare', {
    header: 'Fare',
    cell: (info) => formatCurrency(info.getValue()),
  }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: (info) => <StatusBadge status={info.getValue()} />,
  }),
  columnHelper.accessor('createdAt', {
    header: 'Date',
    cell: (info) => formatDateTime(info.getValue()),
  }),
  columnHelper.display({
    id: 'actions',
    cell: ({ row }) => (
      <Button variant="ghost" size="icon" asChild>
        <Link to={`/dashboard/bookings/${row.original.id}`}>
          <Eye className="h-4 w-4" />
        </Link>
      </Button>
    ),
  }),
]

export function BookingsPage() {
  const { data: bookings, isLoading } = useBookings()

  return (
    <div>
      <PageHeader title="Bookings" description="Manage all ride bookings">
        <Button asChild>
          <Link to="/dashboard/bookings/new">
            <Plus className="h-4 w-4 mr-1" /> New Booking
          </Link>
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={bookings || []}
        isLoading={isLoading}
        searchKey="pickupLocation.address"
        searchPlaceholder="Search by pickup address..."
      />
    </div>
  )
}
