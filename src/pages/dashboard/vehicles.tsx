import { PageHeader } from '@/components/common/page-header'
import { DataTable } from '@/components/tables/data-table'
import { StatusBadge } from '@/components/common/status-badge'
import { useVehicles, useDeleteVehicle } from '@/hooks/use-vehicles'
import { createColumnHelper } from '@tanstack/react-table'
import type { Vehicle } from '@/types'
import { Button } from '@/components/ui/button'
import { Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { ConfirmDialog } from '@/components/common/confirm-dialog'

const columnHelper = createColumnHelper<Vehicle>()

export function VehiclesPage() {
  const { data: vehicles, isLoading } = useVehicles()
  const deleteVehicle = useDeleteVehicle()
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const columns = [
    columnHelper.accessor('registrationNumber', {
      header: 'Reg. Number',
      cell: (info) => <span className="font-mono">{info.getValue()}</span>,
    }),
    columnHelper.accessor('model', { header: 'Model' }),
    columnHelper.accessor('color', { header: 'Color' }),
    columnHelper.accessor('type', {
      header: 'Type',
      cell: (info) => <span className="capitalize">{info.getValue()}</span>,
    }),
    columnHelper.accessor('capacity', { header: 'Capacity' }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: (info) => <StatusBadge status={info.getValue()} />,
    }),
    columnHelper.display({
      id: 'actions',
      cell: ({ row }) => (
        <Button variant="ghost" size="icon" onClick={() => setDeleteId(row.original.id)}>
          <Trash2 className="h-4 w-4 text-destructive" />
        </Button>
      ),
    }),
  ]

  return (
    <div>
      <PageHeader title="Vehicles" description="Manage your fleet">
        <Button>
          <Plus className="h-4 w-4 mr-1" /> Add Vehicle
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={vehicles || []}
        isLoading={isLoading}
        searchKey="registrationNumber"
        searchPlaceholder="Search by registration..."
      />

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Delete Vehicle"
        description="Are you sure you want to delete this vehicle? This action cannot be undone."
        onConfirm={() => {
          if (deleteId) {
            deleteVehicle.mutate(deleteId)
            setDeleteId(null)
          }
        }}
        loading={deleteVehicle.isPending}
        confirmText="Delete"
      />
    </div>
  )
}
