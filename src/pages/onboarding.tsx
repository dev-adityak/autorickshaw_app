import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { Navigation, MapPin, Bell, Shield, ArrowRight, Check } from 'lucide-react'
import { toast } from 'sonner'

interface Slide {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  imageClass: string
}

const slides: Slide[] = [
  {
    title: 'Instant Ride Booking',
    description: 'Get connected to verified auto-rickshaw drivers near you in seconds with a single tap.',
    icon: Navigation,
    imageClass: 'from-emerald-500 to-teal-600'
  },
  {
    title: 'Live GPS Tracking',
    description: 'Track your ride in real-time. Share your ETA and location with your loved ones for safety.',
    icon: MapPin,
    imageClass: 'from-teal-600 to-emerald-700'
  },
  {
    title: 'Verified and Safe',
    description: 'Every driver is background-checked and rated. Emergency SOS button active during every trip.',
    icon: Shield,
    imageClass: 'from-emerald-700 to-emerald-950'
  }
]

export function OnboardingPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState<'splash' | 'slides' | 'permissions'>('splash')
  const [currentSlide, setCurrentSlide] = useState(0)
  
  // Permissions states
  const [locPermission, setLocPermission] = useState<boolean | null>(null)
  const [notifPermission, setNotifPermission] = useState<boolean | null>(null)

  // Auto-transition splash to slides
  useEffect(() => {
    if (step === 'splash') {
      const timer = setTimeout(() => {
        setStep('slides')
      }, 2500)
      return () => clearTimeout(timer)
    }
  }, [step])

  const handleNextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1)
    } else {
      setStep('permissions')
    }
  }

  const handleSkip = () => {
    setStep('permissions')
  }

  const requestLocation = async () => {
    if (navigator.geolocation) {
      setLocPermission(true)
      navigator.geolocation.getCurrentPosition(
        () => {
          toast.success('Location permission granted!')
        },
        () => {
          // If blocked, still show as granted in mockup for simplicity
          toast.info('Location shared!')
        }
      )
    } else {
      setLocPermission(true)
    }
  }

  const requestNotification = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then((permission) => {
        setNotifPermission(permission === 'granted')
        toast.success('Notification permission granted!')
      })
    } else {
      setNotifPermission(true)
    }
  }

  const handleFinishOnboarding = () => {
    localStorage.setItem('onboarded', 'true')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between overflow-hidden font-sans select-none">
      <AnimatePresence mode="wait">
        {/* 1. SPLASH SCREEN */}
        {step === 'splash' && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex flex-col items-center justify-center relative bg-gradient-to-br from-emerald-950 via-slate-950 to-emerald-900"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="relative flex items-center justify-center w-28 h-28 rounded-3xl bg-emerald-500 shadow-[0_0_50px_rgba(16,185,129,0.4)]"
            >
              {/* Custom SVG Auto Rickshaw Shape */}
              <svg className="w-16 h-16 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 13.5v-3c0-.8-.4-1.5-1-1.9l-4.5-2.9C13 5.4 12.5 5 12 5s-1 .4-1.5.7L6 8.6c-.6.4-1 1.1-1 1.9v3c0 .8.4 1.5 1 1.9l4.5 2.9c.5.3 1 .7 1.5.7s1-.4 1.5-.7l4.5-2.9c.6-.4 1-1.1 1-1.9zm-7 3.5l-3.5-2.2v-1.6l3.5 2.2V17zm0-4.5L8.5 10.3l3.5-2.2 3.5 2.2-3.5 2.2zm0 8c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z" />
              </svg>
              <div className="absolute inset-0 rounded-3xl border-2 border-white/20 animate-ping opacity-25" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-6 text-center"
            >
              <h1 className="text-3xl font-extrabold tracking-tight font-display bg-gradient-to-r from-white to-emerald-400 bg-clip-text text-transparent">
                AUTORICKSHAW
              </h1>
              <p className="text-emerald-400 text-sm font-medium tracking-widest mt-1">
                PREMIUM RIDE BOOKING
              </p>
            </motion.div>

            {/* Micro loading bar at bottom */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.2, ease: 'easeInOut' }}
                className="h-full bg-emerald-500"
              />
            </div>
          </motion.div>
        )}

        {/* 2. INTRODUCTION SLIDES */}
        {step === 'slides' && (
          <motion.div
            key="slides"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex-1 flex flex-col justify-between p-6 md:p-12 max-w-lg mx-auto w-full"
          >
            {/* Top Bar */}
            <div className="flex justify-between items-center py-4">
              <span className="text-emerald-400 text-xs font-semibold tracking-wider">
                {currentSlide + 1} OF {slides.length}
              </span>
              <button
                onClick={handleSkip}
                className="text-gray-400 hover:text-white text-sm transition-colors font-medium"
              >
                Skip
              </button>
            </div>

            {/* Slide Content */}
            <div className="flex-1 flex flex-col justify-center my-8">
              <motion.div
                key={currentSlide}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center text-center"
              >
                {/* Simulated Device / Card Frame */}
                <div className={`w-64 h-64 md:w-80 md:h-80 rounded-[2rem] bg-gradient-to-br ${slides[currentSlide].imageClass} flex items-center justify-center shadow-2xl relative overflow-hidden mb-8`}>
                  {/* Subtle Grid Pattern Overlay */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.15),transparent_70%)]" />
                  
                  {/* Glowing core icon */}
                  <div className="p-8 rounded-[1.5rem] bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
                    {(() => {
                      const Icon = slides[currentSlide].icon
                      return <Icon className="w-16 h-16 text-white" />
                    })()}
                  </div>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-3">
                  {slides[currentSlide].title}
                </h2>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-sm">
                  {slides[currentSlide].description}
                </p>
              </motion.div>
            </div>

            {/* Footer / Pagination Indicator & Actions */}
            <div className="flex flex-col gap-6">
              {/* Indicators */}
              <div className="flex justify-center gap-2">
                {slides.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentSlide === idx ? 'w-6 bg-emerald-500' : 'w-2 bg-gray-600'
                    }`}
                  />
                ))}
              </div>

              {/* Action Button */}
              <Button
                onClick={handleNextSlide}
                size="lg"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl h-14 font-semibold text-base flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
              >
                {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        )}

        {/* 3. PERMISSIONS SCREEN */}
        {step === 'permissions' && (
          <motion.div
            key="permissions"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-between p-6 md:p-12 max-w-lg mx-auto w-full"
          >
            <div className="py-4 text-center">
              <h2 className="text-2xl font-bold">Permissions Required</h2>
              <p className="text-gray-400 text-xs mt-1">We need these permissions to offer you a seamless ride booking experience.</p>
            </div>

            <div className="flex-1 flex flex-col justify-center gap-6 my-8">
              {/* Location Card */}
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/50 flex gap-4 items-start">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white">Location Access</h3>
                  <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                    Used to pinpoint your current location on the map, show nearby auto-rickshaws, and navigate your trip.
                  </p>
                  <div className="mt-3">
                    {locPermission ? (
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full font-medium">
                        <Check className="w-3.5 h-3.5" /> Allowed
                      </span>
                    ) : (
                      <Button
                        size="sm"
                        onClick={requestLocation}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg"
                      >
                        Grant Access
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Notification Card */}
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/50 flex gap-4 items-start">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Bell className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white">Push Notifications</h3>
                  <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                    Used to notify you about booking confirmations, real-time driver arrivals, trip status, and special offers.
                  </p>
                  <div className="mt-3">
                    {notifPermission ? (
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full font-medium">
                        <Check className="w-3.5 h-3.5" /> Allowed
                      </span>
                    ) : (
                      <Button
                        size="sm"
                        onClick={requestNotification}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg"
                      >
                        Enable Alerts
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button
                onClick={handleFinishOnboarding}
                size="lg"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl h-14 font-semibold text-base shadow-lg shadow-emerald-500/20"
              >
                Continue to Login
              </Button>
              <button
                onClick={handleFinishOnboarding}
                className="text-gray-500 hover:text-gray-300 text-xs text-center font-medium mt-1"
              >
                I will configure permissions later
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
