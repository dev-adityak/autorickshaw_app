import { useState } from 'react'
import { useDriverVehicles, useAddVehicle, useDeleteVehicle } from '@/hooks/use-drivers'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ConfirmDialog } from '@/components/common/confirm-dialog'
import { FormField } from '@/components/forms/form-field'
import { Car, Plus, Trash2, RefreshCw } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'

export function VehiclesPage() {
  const { data: vehicles, isLoading, refetch } = useDriverVehicles()
  const addVehicleMutation = useAddVehicle()
  const deleteVehicleMutation = useDeleteVehicle()

  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)

  // Form states
  const [regNumber, setRegNumber] = useState('')
  const [model, setModel] = useState('')
  const [color, setColor] = useState('')
  const [capacity, setCapacity] = useState(3)
  const [type, setType] = useState('auto')

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault()
    if (!regNumber || !model || !color) return

    addVehicleMutation.mutate({
      registrationNumber: regNumber,
      model,
      color,
      capacity,
      type
    }, {
      onSuccess: () => {
        setRegNumber('')
        setModel('')
        setColor('')
        setShowAddForm(false)
      }
    })
  }

  const handleDelete = () => {
    if (deleteId) {
      deleteVehicleMutation.mutate(deleteId, {
        onSuccess: () => setDeleteId(null)
      })
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
      case 'verified':
        return 'bg-emerald-500/10 text-emerald-600 border-emerald-200'
      case 'pending':
        return 'bg-amber-500/10 text-amber-600 border-amber-200'
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200'
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
            <Car className="h-8 w-8 text-emerald-600" />
            My Fleet Vehicles
          </h1>
          <p className="text-slate-500 text-sm mt-1">Register, verify, and select your active AutoRickshaw to go online.</p>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            className="border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl"
          >
            <RefreshCw className="w-4 h-4" />
          </Button>
          <Button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold h-10 text-xs shadow-md shadow-emerald-500/10"
          >
            <Plus className="w-4 h-4 mr-1" /> Add Vehicle
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-6">
        {/* Left column: Add Vehicle Form (Col Span 2) */}
        {showAddForm && (
          <Card className="md:col-span-2 rounded-[1.5rem] border border-slate-200 shadow-md bg-white h-fit">
            <CardHeader>
              <CardTitle className="text-base font-bold text-slate-800">Add New Auto</CardTitle>
              <CardDescription>Enter details of the auto rickshaw you wish to add.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddVehicle} className="space-y-4">
                <FormField label="Registration Number" required>
                  <Input
                    placeholder="e.g. KA-03-EB-4192"
                    value={regNumber}
                    onChange={(e) => setRegNumber(e.target.value)}
                    className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                  />
                </FormField>

                <FormField label="Vehicle Model" required>
                  <Input
                    placeholder="e.g. Bajaj RE EV / Piaggio Ape"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                  />
                </FormField>

                <div className="grid grid-cols-2 gap-3">
                  <FormField label="Color" required>
                    <Input
                      placeholder="e.g. Yellow-Green"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                    />
                  </FormField>
                  <FormField label="Capacity" required>
                    <Input
                      type="number"
                      value={capacity}
                      onChange={(e) => setCapacity(parseInt(e.target.value))}
                      className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                    />
                  </FormField>
                </div>

                <FormField label="Vehicle Type" required>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl h-11 px-3 text-xs outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  >
                    <option value="auto">Standard Auto</option>
                    <option value="sedan">Premium Auto</option>
                    <option value="mini">Shared Auto</option>
                  </select>
                </FormField>

                <Button
                  type="submit"
                  disabled={addVehicleMutation.isPending}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl h-11 font-bold shadow-md shadow-emerald-500/10 mt-2"
                >
                  {addVehicleMutation.isPending ? 'Saving...' : 'Register Vehicle'}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Right Column: Fleet List (Col Span depends if form open) */}
        <div className={showAddForm ? 'md:col-span-3 space-y-4' : 'md:col-span-5 space-y-4'}>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2].map((n) => (
                <Skeleton key={n} className="h-28 w-full rounded-2xl" />
              ))}
            </div>
          ) : !vehicles || vehicles.length === 0 ? (
            <Card className="rounded-[1.5rem] border border-slate-200 bg-white p-12 text-center text-slate-400">
              <Car className="h-10 w-10 mx-auto opacity-30 mb-2" />
              <p className="text-xs">No vehicles registered yet.</p>
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {vehicles.map((veh) => (
                <Card key={veh.id} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all">
                  <CardHeader className="pb-3 border-b border-slate-100 flex flex-row justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{veh.model}</h4>
                      <span className="font-mono text-[10px] text-slate-400 font-semibold block mt-0.5">{veh.registrationNumber}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${getStatusColor(veh.status)}`}>
                      {veh.status}
                    </span>
                  </CardHeader>
                  <CardContent className="pt-3 pb-4 flex justify-between items-center">
                    <div className="text-xs space-y-0.5">
                      <p className="text-slate-500">Color: <span className="font-semibold text-slate-700">{veh.color}</span></p>
                      <p className="text-slate-500">Capacity: <span className="font-semibold text-slate-700">{veh.capacity} seats</span></p>
                    </div>

                    <button
                      onClick={() => setDeleteId(veh.id)}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-50 rounded-xl transition-all"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={() => setDeleteId(null)}
        title="Delete Vehicle"
        description="Are you sure you want to delete this vehicle registration? Drivers won't be able to select it to go online."
        onConfirm={handleDelete}
        loading={deleteVehicleMutation.isPending}
        confirmText="Remove"
      />
    </div>
  )
}
