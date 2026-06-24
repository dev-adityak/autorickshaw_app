import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FormField } from '@/components/forms/form-field'
import { Select } from '@/components/ui/select'
import { bookingSchema, type BookingFormData } from '@/schemas'
import { useCreateBooking } from '@/hooks/use-bookings'
import { PageHeader } from '@/components/common/page-header'
import { ArrowLeft } from 'lucide-react'

export function CreateBookingPage() {
  const navigate = useNavigate()
  const createBooking = useCreateBooking()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  })

  const onSubmit = (data: BookingFormData) => {
    createBooking.mutate(data, {
      onSuccess: () => navigate('/dashboard/bookings'),
    })
  }

  return (
    <div>
      <PageHeader title="New Booking" description="Create a new ride booking">
        <Button variant="outline" onClick={() => navigate('/dashboard/bookings')}>
          <ArrowLeft className="h-4 w-4 mr-1" /> Back
        </Button>
      </PageHeader>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Booking Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label="Pickup Address" error={errors.pickupAddress} required>
              <Input placeholder="Enter pickup location" {...register('pickupAddress')} />
            </FormField>
            <FormField label="Dropoff Address" error={errors.dropoffAddress} required>
              <Input placeholder="Enter destination" {...register('dropoffAddress')} />
            </FormField>
            <FormField label="Vehicle Type" error={errors.vehicleType} required>
              <Select
                {...register('vehicleType')}
                options={[
                  { value: 'auto', label: 'Auto Rickshaw' },
                  { value: 'mini', label: 'Mini' },
                  { value: 'sedan', label: 'Sedan' },
                  { value: 'suv', label: 'SUV' },
                ]}
                placeholder="Select vehicle type"
              />
            </FormField>
            <FormField label="Schedule (optional)" error={errors.scheduledAt}>
              <Input type="datetime-local" {...register('scheduledAt')} />
            </FormField>
            {createBooking.error && (
              <p className="text-sm text-destructive">
                {(createBooking.error as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Failed to create booking'}
              </p>
            )}
            <Button type="submit" disabled={createBooking.isPending}>
              {createBooking.isPending ? 'Creating...' : 'Create Booking'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
