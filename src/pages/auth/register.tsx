import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FormField } from '@/components/forms/form-field'
import { Select } from '@/components/ui/select'
import { registerSchema, type RegisterFormData } from '@/schemas'
import { useRegister } from '@/hooks/use-auth'
import { CarTaxiFront } from 'lucide-react'

export function RegisterPage() {
  const registerMutation = useRegister()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = (data: RegisterFormData) => {
    registerMutation.mutate(data)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-2">
            <CarTaxiFront className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="text-2xl">Create account</CardTitle>
          <CardDescription>Join AutoRickshaw today</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label="Full Name" error={errors.name} required>
              <Input placeholder="John Doe" {...register('name')} />
            </FormField>
            <FormField label="Email" error={errors.email} required>
              <Input type="email" placeholder="you@example.com" {...register('email')} />
            </FormField>
            <FormField label="Phone" error={errors.phone} required>
              <Input placeholder="+91 9876543210" {...register('phone')} />
            </FormField>
            <FormField label="I want to" error={errors.role} required>
              <Select
                {...register('role')}
                options={[
                  { value: 'passenger', label: 'Book Rides (Passenger)' },
                  { value: 'driver', label: 'Drive (Driver)' },
                ]}
                placeholder="Select role"
              />
            </FormField>
            <FormField label="Password" error={errors.password} required>
              <Input type="password" placeholder="••••••" {...register('password')} />
            </FormField>
            <FormField label="Confirm Password" error={errors.confirmPassword} required>
              <Input type="password" placeholder="••••••" {...register('confirmPassword')} />
            </FormField>
            {registerMutation.error && (
              <p className="text-sm text-destructive">
                {(registerMutation.error as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Registration failed'}
              </p>
            )}
            <Button type="submit" className="w-full" disabled={registerMutation.isPending}>
              {registerMutation.isPending ? 'Creating account...' : 'Create account'}
            </Button>
          </form>
          <p className="text-sm text-muted-foreground text-center mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
