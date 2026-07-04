import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { authApi } from '@/services/auth'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, XCircle, Loader2, CarTaxiFront } from 'lucide-react'
import { toast } from 'sonner'

export function VerifyEmailPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying')
  const [message, setMessage] = useState('Verifying your email address...')

  useEffect(() => {
    if (!token) {
      setStatus('error')
      setMessage('Missing verification token in URL.')
      return
    }

    authApi.verifyEmail(token)
      .then(() => {
        setStatus('success')
        setMessage('Your email has been verified successfully. You can now login.')
        toast.success('Email verified successfully!')
      })
      .catch((err) => {
        setStatus('error')
        setMessage(err.response?.data?.message || 'Verification token is invalid or has expired.')
        toast.error('Verification failed.')
      })
  }, [token])

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="flex justify-center mb-6">
          <div className="h-14 w-14 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)]">
            <CarTaxiFront className="h-7 w-7 text-white" />
          </div>
        </div>

        <Card className="glass-panel text-card-foreground border-slate-800 soft-shadow-lg text-center">
          <CardHeader>
            <CardTitle className="text-2xl font-bold tracking-tight text-slate-800">Email Verification</CardTitle>
            <CardDescription className="text-slate-500">Checking your registration status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 flex flex-col items-center">
            {status === 'verifying' && (
              <div className="flex flex-col items-center gap-4 py-6">
                <Loader2 className="h-12 w-12 animate-spin text-emerald-500" />
                <p className="text-slate-700 text-sm font-medium">{message}</p>
              </div>
            )}

            {status === 'success' && (
              <div className="flex flex-col items-center gap-4 py-6">
                <CheckCircle2 className="h-14 w-14 text-emerald-500 animate-bounce" />
                <p className="text-slate-700 text-sm font-medium">{message}</p>
                <Button asChild className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl w-full mt-4 h-12">
                  <Link to="/login">Go to Login</Link>
                </Button>
              </div>
            )}

            {status === 'error' && (
              <div className="flex flex-col items-center gap-4 py-6">
                <XCircle className="h-14 w-14 text-red-500" />
                <p className="text-slate-700 text-sm font-medium">{message}</p>
                <Button asChild variant="outline" className="border-slate-300 hover:bg-slate-100 rounded-2xl w-full mt-4 h-12 text-slate-700">
                  <Link to="/login">Back to Login</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
