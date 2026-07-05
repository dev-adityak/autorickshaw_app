import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FormField } from '@/components/forms/form-field'
import { useResetPassword } from '@/hooks/use-auth'
import { CarTaxiFront, KeyRound } from 'lucide-react'
import { toast } from 'sonner'

const resetSchema = z.object({
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
})

type ResetFormData = z.infer<typeof resetSchema>

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const resetPassword = useResetPassword()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetFormData>({
    resolver: zodResolver(resetSchema),
  })

  const onSubmit = (data: ResetFormData) => {
    if (!token) {
      toast.error('Invalid or missing reset token. Please request a new link.')
      return
    }
    resetPassword.mutate({
      token,
      newPassword: data.password
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="flex justify-center mb-6">
          <div className="h-14 w-14 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)]">
            <CarTaxiFront className="h-7 w-7 text-white" />
          </div>
        </div>

        <Card className="glass-panel text-card-foreground border-slate-800 soft-shadow-lg">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-1 text-emerald-500">
              <KeyRound className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight text-slate-800">Reset Password</CardTitle>
            <CardDescription className="text-slate-600 mt-2">
              Create a new secure password for your account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <FormField label="New Password" error={errors.password} required>
                <Input
                  type="password"
                  placeholder="••••••••"
                  className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white text-slate-900"
                  {...register('password')}
                />
              </FormField>

              <FormField label="Confirm New Password" error={errors.confirmPassword} required>
                <Input
                  type="password"
                  placeholder="••••••••"
                  className="rounded-xl border-slate-300 focus:border-emerald-500 focus:ring-emerald-500 bg-white text-slate-900"
                  {...register('confirmPassword')}
                />
              </FormField>

              {!token && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 text-xs text-center font-medium">
                  Warning: No token found in URL. Password reset might fail.
                </div>
              )}

              <Button
                type="submit"
                disabled={resetPassword.isPending}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl h-12 font-semibold shadow-lg shadow-emerald-500/10 transition-all mt-6"
              >
                {resetPassword.isPending ? 'Resetting...' : 'Reset Password'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
