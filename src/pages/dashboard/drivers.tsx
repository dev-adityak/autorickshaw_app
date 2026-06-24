import { PageHeader } from '@/components/common/page-header'
import { DataTable } from '@/components/tables/data-table'
import { StatusBadge } from '@/components/common/status-badge'
import { useDrivers } from '@/hooks/use-drivers'
import { createColumnHelper } from '@tanstack/react-table'
import type { Driver } from '@/types'

const columnHelper = createColumnHelper<Driver>()

export function DriversPage() {
  const { data: drivers, isLoading } = useDrivers()

  const columns = [
    columnHelper.accessor('user.name', {
      header: 'Name',
      cell: (info) => info.getValue() || 'N/A',
    }),
    columnHelper.accessor('user.email', {
      header: 'Email',
      cell: (info) => info.getValue() || 'N/A',
    }),
    columnHelper.accessor('user.phone', {
      header: 'Phone',
      cell: (info) => info.getValue() || 'N/A',
    }),
    columnHelper.accessor('licenseNumber', {
      header: 'License',
      cell: (info) => <span className="font-mono">{info.getValue()}</span>,
    }),
    columnHelper.accessor('rating', {
      header: 'Rating',
      cell: (info) => `${info.getValue().toFixed(1)} ⭐`,
    }),
    columnHelper.accessor('totalRides', { header: 'Total Rides' }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: (info) => <StatusBadge status={info.getValue()} />,
    }),
  ]

  return (
    <div>
      <PageHeader title="Drivers" description="Manage your drivers" />

      <DataTable
        columns={columns}
        data={drivers || []}
        isLoading={isLoading}
        searchKey="user.name"
        searchPlaceholder="Search by driver name..."
      />
    </div>
  )
}
