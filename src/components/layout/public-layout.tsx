import { useEffect } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { CarTaxiFront } from 'lucide-react'

export function PublicLayout() {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onboarded = localStorage.getItem('onboarded') === 'true'
    if (!onboarded && location.pathname !== '/onboarding') {
      navigate('/onboarding', { replace: true })
    }
  }, [location.pathname, navigate])

  const isOnboarding = location.pathname === '/onboarding'

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      {/* Dynamic top bar header - hide during onboarding */}
      {!isOnboarding && (
        <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur sticky top-0 z-30">
          <div className="container mx-auto px-4 h-14 flex items-center gap-2">
            <CarTaxiFront className="h-6 w-6 text-emerald-500" />
            <span className="font-bold text-lg text-white">AutoRickshaw</span>
          </div>
        </header>
      )}
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>
    </div>
  )
}
