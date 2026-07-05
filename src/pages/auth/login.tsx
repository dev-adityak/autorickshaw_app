import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FormField } from '@/components/forms/form-field'
import { loginSchema, type LoginFormData } from '@/schemas'
import { useLogin } from '@/hooks/use-auth'
import { CarTaxiFront, LogIn, Lock, User } from 'lucide-react'
import { motion } from 'framer-motion'

export function LoginPage() {
  const login = useLogin()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = (data: LoginFormData) => {
    login.mutate(data)
  }

  // Pre-fill demo credentials for testing
  const handleQuickLogin = (role: 'passenger' | 'driver' | 'admin') => {
    let email = 'passenger@demo.com'
    if (role === 'driver') email = 'driver@demo.com'
    if (role === 'admin') email = 'admin@demo.com'
    
    login.mutate({ email, password: 'password123' })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-10 w-72 h-72 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-10 w-80 h-80 rounded-full bg-teal-500/10 blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md relative z-10"
      >
        <div className="flex justify-center mb-6">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="h-14 w-14 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-[0_0_35px_rgba(16,185,129,0.35)]"
          >
            <CarTaxiFront className="h-7 w-7 text-white" />
          </motion.div>
        </div>

        <Card className="glass-panel text-card-foreground border-slate-800 soft-shadow-lg overflow-hidden">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl font-bold tracking-tight text-slate-800">Welcome Back</CardTitle>
            <CardDescription className="text-slate-500 mt-1">Sign in to book your AutoRickshaw ride</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <FormField label="Email or Username" error={errors.email} required>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input 
                    type="text" 
                    placeholder="e.g. you@example.com or your_username" 
                    className="pl-10 rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white text-slate-900"
                    {...register('email')} 
                  />
                </div>
              </FormField>

              <FormField label="Password" error={errors.password} required>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input 
                    type="password" 
                    placeholder="••••••" 
                    className="pl-10 rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white text-slate-900"
                    {...register('password')} 
                  />
                </div>
              </FormField>

              <div className="text-right">
                <Link 
                  to="/forgot-password" 
                  className="text-xs text-emerald-600 hover:text-emerald-700 font-semibold transition-colors hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl h-12 font-semibold shadow-lg shadow-emerald-500/10 transition-all flex items-center justify-center gap-2"
                disabled={login.isPending}
              >
                <LogIn className="h-4 w-4" />
                {login.isPending ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <p className="text-sm text-slate-500 text-center mt-6">
              Don't have an account?{' '}
              <Link to="/register" className="text-emerald-600 hover:text-emerald-700 font-semibold hover:underline transition-colors">
                Register
              </Link>
            </p>

            {/* Quick Demo Logins Section */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              <span className="block text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
                Quick Demo Access
              </span>
              <div className="grid grid-cols-3 gap-2">
                <Button 
                  size="sm"
                  variant="outline" 
                  onClick={() => handleQuickLogin('passenger')}
                  className="text-xs border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl"
                >
                  Passenger
                </Button>
                <Button 
                  size="sm"
                  variant="outline" 
                  onClick={() => handleQuickLogin('driver')}
                  className="text-xs border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl"
                >
                  Driver
                </Button>
                <Button 
                  size="sm"
                  variant="outline" 
                  onClick={() => handleQuickLogin('admin')}
                  className="text-xs border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl"
                >
                  Admin
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
