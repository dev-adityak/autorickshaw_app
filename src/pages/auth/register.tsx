import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FormField } from '@/components/forms/form-field'
import { registerSchema, type RegisterFormData } from '@/schemas'
import { useRegister } from '@/hooks/use-auth'
import { CarTaxiFront, UserPlus, Mail, Lock, Phone, User } from 'lucide-react'
import { motion } from 'framer-motion'

export function RegisterPage() {
  const registerMutation = useRegister()
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: 'passenger'
    }
  })

  const selectedRole = watch('role')

  const onSubmit = (data: RegisterFormData) => {
    registerMutation.mutate({
      username: data.username,
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
      role: data.role
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white relative overflow-hidden">
      <div className="absolute top-1/4 -left-10 w-72 h-72 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-10 w-80 h-80 rounded-full bg-teal-500/10 blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md relative z-10"
      >
        <div className="flex justify-center mb-6">
          <div className="h-14 w-14 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-[0_0_35px_rgba(16,185,129,0.35)]">
            <CarTaxiFront className="h-7 w-7 text-white" />
          </div>
        </div>

        <Card className="glass-panel text-card-foreground border-slate-800 soft-shadow-lg">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl font-bold tracking-tight text-slate-800">Create Account</CardTitle>
            <CardDescription className="text-slate-500 mt-1">Get started with AutoRickshaw today</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Role Toggle Tabs */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setValue('role', 'passenger')}
                  className={`py-2 px-3 text-sm font-semibold rounded-lg transition-all ${
                    selectedRole === 'passenger'
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Passenger
                </button>
                <button
                  type="button"
                  onClick={() => setValue('role', 'driver')}
                  className={`py-2 px-3 text-sm font-semibold rounded-lg transition-all ${
                    selectedRole === 'driver'
                      ? 'bg-white text-emerald-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Driver Partner
                </button>
              </div>

              <FormField label="Full Name" error={errors.name} required>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input 
                    type="text" 
                    placeholder="Aditya Kumar" 
                    className="pl-10 rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white text-slate-900"
                    {...register('name')} 
                  />
                </div>
              </FormField>

              <FormField label="Username" error={errors.username} required>
                <div className="relative">
                  <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input 
                    type="text" 
                    placeholder="aditya_k" 
                    className="pl-10 rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white text-slate-900"
                    {...register('username')} 
                  />
                </div>
              </FormField>

              <FormField label="Email Address" error={errors.email} required>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input 
                    type="email" 
                    placeholder="aditya@example.com" 
                    className="pl-10 rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white text-slate-900"
                    {...register('email')} 
                  />
                </div>
              </FormField>

              <FormField label="Phone Number" error={errors.phone} required>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input 
                    type="tel" 
                    placeholder="9876543210" 
                    className="pl-10 rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white text-slate-900"
                    {...register('phone')} 
                  />
                </div>
              </FormField>

              <FormField label="Password" error={errors.password} required>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10 rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white text-slate-900"
                    {...register('password')} 
                  />
                </div>
              </FormField>

              <FormField label="Confirm Password" error={errors.confirmPassword} required>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10 rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white text-slate-900"
                    {...register('confirmPassword')} 
                  />
                </div>
              </FormField>

              <Button 
                type="submit" 
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl h-12 font-semibold shadow-lg shadow-emerald-500/10 transition-all flex items-center justify-center gap-2 mt-6"
                disabled={registerMutation.isPending}
              >
                <UserPlus className="h-4 w-4" />
                {registerMutation.isPending ? 'Registering...' : 'Sign Up'}
              </Button>
            </form>

            <p className="text-sm text-slate-500 text-center mt-6">
              Already have an account?{' '}
              <Link to="/login" className="text-emerald-600 hover:text-emerald-700 font-semibold hover:underline transition-colors">
                Sign In
              </Link>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
