import { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, CarTaxiFront, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'

export function OTPVerificationPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const email = (location.state as any)?.email || 'your email'

  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', ''])
  const [timer, setTimer] = useState(30)
  const [isVerifying, setIsVerifying] = useState(false)
  const inputsRef = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000)
      return () => clearInterval(interval)
    }
  }, [timer])

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return // Allow only numbers
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1) // keep only last character
    setOtp(newOtp)

    // Move focus forward if value is typed
    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Move focus backward on backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, 6)
    if (!/^\d+$/.test(pastedData)) return

    const newOtp = [...otp]
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i]
    }
    setOtp(newOtp)
    inputsRef.current[Math.min(pastedData.length, 5)]?.focus()
  }

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault()
    const code = otp.join('')
    if (code.length < 6) {
      toast.error('Please enter the full 6-digit code')
      return
    }

    setIsVerifying(true)
    setTimeout(() => {
      setIsVerifying(false)
      toast.success('OTP verified successfully!')
      navigate('/dashboard')
    }, 1500)
  }

  const handleResend = () => {
    setTimer(30)
    toast.success('New OTP sent to ' + email)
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
              <ShieldCheck className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight text-slate-800">Verify OTP</CardTitle>
            <CardDescription className="text-slate-600 mt-2">
              We sent a 6-digit verification code to <span className="font-medium text-emerald-600">{email}</span>.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleVerify} className="space-y-6">
              {/* OTP Input Grid */}
              <div className="flex justify-between gap-2 max-w-xs mx-auto">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    inputMode="numeric"
                    pattern="\d*"
                    maxLength={1}
                    value={digit}
                    ref={(el) => { inputsRef.current[index] = el }}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className="w-11 h-12 text-center text-xl font-bold rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-900 outline-none transition-all shadow-sm"
                  />
                ))}
              </div>

              <div className="text-center text-sm text-slate-600">
                {timer > 0 ? (
                  <p>Resend code in <span className="font-semibold text-emerald-600">{timer}s</span></p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResend}
                    className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors hover:underline"
                  >
                    Resend Code
                  </button>
                )}
              </div>

              <Button
                type="submit"
                disabled={isVerifying}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl h-12 font-semibold shadow-lg shadow-emerald-500/10 transition-all"
              >
                {isVerifying ? 'Verifying...' : 'Verify & Continue'}
              </Button>
            </form>

            <div className="text-center mt-6">
              <Link to="/login" className="text-slate-600 hover:text-slate-900 text-sm font-medium inline-flex items-center gap-1.5 transition-colors">
                <ArrowLeft className="h-4 w-4" /> Back to sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
